import { IEntry } from '../pages/Dashboard/hooks/useEntries'
import { createHarnessArtifact, patchHarnessArtifact } from './harnessEngine'
import { createFirestoreHarnessStorage } from './firestoreHarnessStorage'

/** Minimal in-memory Firestore stand-in covering the operations the harness uses. */
const mockStore = { docs: [] as Array<{ path: string; data: Record<string, unknown> }> }

jest.mock('./firebase', () => ({ database: {} }))

jest.mock('firebase/firestore', () => {
  const make = () => {
    const collection = (parent: unknown, name: string) => ({
      kind: 'collection',
      path: `${(parent as { path?: string })?.path || ''}/${name}`,
    })

    return {
      __esModule: true,
      collection,
      doc: (_db: unknown, ...segments: string[]) => ({
        kind: 'doc',
        path: segments.join('/'),
      }),
      getDocs: async (ref: { path: string }) => {
        const prefix = ref.path.endsWith('/entries') ? `${ref.path}/` : ref.path
        const docs = mockStore.docs
          .filter((entry) => entry.path.startsWith(prefix))
          .map((entry) => ({
            id: entry.path.slice(prefix.length),
            data: () => entry.data,
            ref: { path: entry.path },
          }))

        return { docs }
      },
      addDoc: async (ref: { path: string }, data: Record<string, unknown>) => {
        const id = `auto-${mockStore.docs.length + 1}`
        mockStore.docs.push({ path: `${ref.path}/${id}`, data })

        return { id }
      },
      setDoc: async (ref: { path: string }, data: Record<string, unknown>) => {
        const index = mockStore.docs.findIndex((entry) => entry.path === ref.path)

        if (index >= 0) {
          mockStore.docs[index] = { path: ref.path, data }
        } else {
          mockStore.docs.push({ path: ref.path, data })
        }
      },
      deleteDoc: async (ref: { path: string }) => {
        const index = mockStore.docs.findIndex((entry) => entry.path === ref.path)

        if (index >= 0) {
          mockStore.docs.splice(index, 1)
        }
      },
    }
  }

  return make()
})

const seedEntry = (id: string, content: Record<string, unknown>, date = '2026-02-01'): IEntry => ({
  uid: 'user-1',
  id,
  content: JSON.stringify(content),
  date,
  createdAt: `${date}T00:00:00.000Z`,
})

describe('createFirestoreHarnessStorage', () => {
  beforeEach(() => {
    mockStore.docs = []
  })

  it('persists an artifact note that can be listed back with its session tags', async () => {
    const onNotesChanged = jest.fn()
    const storage = createFirestoreHarnessStorage('user-1', onNotesChanged)

    const created = await storage.createNote({
      title: 'Plan',
      text: '# Plan\n\ndo the thing',
      tags: ['artifacts', 'session:session-1'],
      date: '2026-02-03',
      sessionId: 'session-1',
    })

    expect(created.title).toBe('Plan')
    expect(created.tags).toEqual(['artifacts', 'session:session-1'])

    const listed = await storage.listNotes()
    expect(listed).toHaveLength(1)
    expect(listed[0].title).toBe('Plan')
    expect(listed[0].sessionId).toBe('session-1')

    void onNotesChanged
  })

  it('notifies the dashboard when the harness creates or patches an artifact', async () => {
    const onNotesChanged = jest.fn()
    const storage = createFirestoreHarnessStorage('user-1', onNotesChanged)

    const artifact = await createHarnessArtifact(storage, 'session-1', 'Plan', 'first version')

    expect(onNotesChanged).toHaveBeenCalledTimes(1)
    // and the note is immediately visible through the storage the explorer reads
    expect((await storage.listNotes()).map((note) => note.title)).toEqual(['Plan'])

    await patchHarnessArtifact(storage, 'session-1', artifact.path, 'first version', 'second')

    expect(onNotesChanged).toHaveBeenCalledTimes(2)
    expect((await storage.listNotes())[0].text).toContain('second')
  })

  it('keeps existing notes and updates them in place', async () => {
    mockStore.docs.push({
      path: 'users/user-1/entries/note-1',
      data: {
        ...seedEntry('note-1', { title: 'Recipe', tags: ['food'], text: 'flour', color: '#fff' }),
      },
    })

    const storage = createFirestoreHarnessStorage('user-1')
    await storage.updateNote('note-1', { text: 'flour and water' })

    const listed = await storage.listNotes()
    expect(listed).toHaveLength(1)
    expect(listed[0].text).toBe('flour and water')
    expect(listed[0].tags).toEqual(['food'])
  })

  it('never writes an undefined field to the store', async () => {
    const storage = createFirestoreHarnessStorage('user-1')
    await storage.createNote({
      title: 'Plan',
      text: 'body',
      tags: ['artifacts'],
      date: '2026-02-03',
      sessionId: 'session-1',
    })

    const raw = JSON.stringify(mockStore.docs[0].data)
    expect(raw).not.toContain('undefined')
    expect(mockStore.docs[0].data.emoji).toBeUndefined()
  })

  it('deletes a note by its app-level id', async () => {
    mockStore.docs.push({
      path: 'users/user-1/entries/note-1',
      data: { ...seedEntry('note-1', { title: 'X', tags: [], text: '' }) },
    })

    const storage = createFirestoreHarnessStorage('user-1')
    await storage.deleteNote('note-1')

    expect(await storage.listNotes()).toHaveLength(0)
  })
})
