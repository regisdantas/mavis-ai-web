import { addDoc, collection, deleteDoc, doc, getDocs, setDoc } from 'firebase/firestore'

import { database } from './firebase'
import { HarnessNote, HarnessStorage } from './harnessEngine'
import { getTags, isJsonString } from '../utils'
import { withoutUndefined } from './firestoreSanitize'
import { parseNoteContent } from '../pages/Dashboard/utils/cardUtils'
import { IEntry } from '../pages/Dashboard/hooks/useEntries'
import { ChatSession } from '../pages/Dashboard/types/chat'

const entriesCollection = (userId: string) => collection(doc(database, 'users', userId), 'entries')
const sessionsCollection = (userId: string) =>
  collection(doc(database, 'users', userId), 'chatSessions')

const toHarnessNote = (entry: IEntry): HarnessNote => {
  const content = parseNoteContent(entry.content, isJsonString)
  const parsed = isJsonString(entry.content) ? JSON.parse(entry.content) : {}

  return {
    id: entry.id,
    title: content.title,
    text: content.text,
    tags: getTags(entry.content),
    date: entry.date,
    ...(entry.emoji ? { emoji: entry.emoji } : {}),
    ...(typeof parsed.sessionId === 'string' ? { sessionId: parsed.sessionId } : {}),
    ...(typeof parsed.skillSlug === 'string' ? { skillSlug: parsed.skillSlug } : {}),
    ...(typeof parsed.description === 'string' ? { description: parsed.description } : {}),
  }
}

/**
 * Firestore-backed harness storage. Notes are addressed by their app-level id,
 * which is what the agent sees and what the harness writes back, so the
 * artifacts stay in the same collection as every other note.
 */
export function createFirestoreHarnessStorage(
  userId: string,
  onNotesChanged?: () => void | Promise<void>
): HarnessStorage {
  const findEntryDocuments = async (entryId: string) => {
    const snapshot = await getDocs(entriesCollection(userId))

    return snapshot.docs.filter((document) => (document.data() as IEntry).id === entryId)
  }

  const readEntries = async (): Promise<IEntry[]> => {
    const snapshot = await getDocs(entriesCollection(userId))

    return snapshot.docs.map((document) => {
      const entry = document.data() as IEntry

      return { ...entry, createdAt: entry.createdAt || entry.date }
    })
  }

  const writeEntry = async (entry: IEntry) => {
    const documents = await findEntryDocuments(entry.id)
    const payload = withoutUndefined(entry)

    if (!documents.length) {
      await addDoc(entriesCollection(userId), payload)

      return
    }

    await Promise.all(
      documents.map((document) =>
        setDoc(doc(database, `users/${userId}/entries/${document.id}`), payload)
      )
    )
  }

  return {
    onNotesChanged,
    listNotes: async () => (await readEntries()).map(toHarnessNote),

    listSessions: async () => {
      const snapshot = await getDocs(sessionsCollection(userId))

      return snapshot.docs
        .map((document) => document.data() as ChatSession)
        .map((session) => ({
          id: session.id,
          title: session.title,
          model: session.model,
          updatedAt: session.updatedAt,
          messages: session.messages?.length || 0,
        }))
    },

    createNote: async ({ title, text, tags, date, emoji, sessionId, skillSlug, description }) => {
      const noteDate = date || new Date().toISOString().slice(0, 10)
      const now = new Date().toISOString()
      const entry: IEntry = {
        uid: userId,
        id: `harness-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
        content: JSON.stringify({
          title,
          type: 'record',
          tags,
          text,
          color: '#fff',
          pinned: false,
          collapsed: false,
          sessionId,
          ...(skillSlug ? { skillSlug } : {}),
          ...(description ? { description } : {}),
        }),
        date: noteDate,
        ...(emoji ? { emoji } : {}),
        createdAt: now,
      }

      await writeEntry(entry)

      return toHarnessNote(entry)
    },

    updateNote: async (id, update) => {
      const entry = (await readEntries()).find((candidate) => candidate.id === id)

      if (!entry) {
        throw new Error(`The note "${id}" no longer exists.`)
      }

      const content = parseNoteContent(entry.content, isJsonString)
      const updatedEntry: IEntry = {
        ...entry,
        content: JSON.stringify({
          ...content,
          ...(update.title === undefined ? {} : { title: update.title }),
          ...(update.text === undefined ? {} : { text: update.text }),
          ...(update.tags === undefined ? {} : { tags: update.tags }),
          ...(update.skillSlug === undefined ? {} : { skillSlug: update.skillSlug }),
          ...(update.description === undefined ? {} : { description: update.description }),
        }),
      }

      await writeEntry(updatedEntry)

      return toHarnessNote(updatedEntry)
    },

    deleteNote: async (id) => {
      const documents = await findEntryDocuments(id)

      await Promise.all(
        documents.map((document) =>
          deleteDoc(doc(database, `users/${userId}/entries/${document.id}`))
        )
      )
    },

    currentDate: () => new Date().toISOString().slice(0, 10),
  }
}
