import {
  AI_INSTRUCTIONS_TAG,
  AI_SKILLS_TAG,
  LEGACY_AI_INSTRUCTION_TAG,
  sessionTagFor,
} from '../pages/Dashboard/utils/cardUtils'
import {
  createHarnessArtifact,
  createHarnessCheckpoint,
  createDefaultHarnessState,
  executeHarnessTool,
  HarnessNote,
  HarnessStorage,
  listHarnessArtifacts,
  normalizeHarnessState,
  parseHarnessAgentAction,
  parseHarnessAgentActionDetailed,
  patchHarnessArtifact,
  restoreHarnessCheckpoint,
  searchNotes,
  searchNotesResult,
} from './harnessEngine'

const makeStorage = (seed: HarnessNote[] = []) => {
  const notes = [...seed]
  let counter = 0

  const storage: HarnessStorage = {
    listNotes: async () => notes.map((note) => ({ ...note })),
    listSessions: async () => [
      {
        id: 'session-1',
        title: 'New Chat',
        model: 'gpt-6-luna',
        updatedAt: '2026-02-03',
        messages: 2,
      },
    ],
    createNote: async ({ title, text, tags, date, sessionId, emoji, skillSlug, description }) => {
      counter += 1
      const note: HarnessNote = {
        id: `note-${counter}`,
        title,
        text,
        tags,
        date: date || '2026-02-03',
        sessionId,
        ...(skillSlug ? { skillSlug } : {}),
        ...(description ? { description } : {}),
        ...(emoji ? { emoji } : {}),
      }
      notes.push(note)
      return { ...note }
    },
    updateNote: async (id, update) => {
      const index = notes.findIndex((note) => note.id === id)

      if (index < 0) {
        throw new Error(`Missing note ${id}`)
      }

      notes[index] = { ...notes[index], ...update }
      return { ...notes[index] }
    },
    deleteNote: async (id) => {
      const index = notes.findIndex((note) => note.id === id)

      if (index >= 0) {
        notes.splice(index, 1)
      }
    },
    currentDate: () => '2026-02-03',
  }

  return { storage, notes }
}

const note = (overrides: Partial<HarnessNote> & { id: string }): HarnessNote => ({
  title: 'Untitled',
  text: '',
  tags: [],
  date: '2026-02-01',
  ...overrides,
})

describe('parseHarnessAgentAction', () => {
  it('parses progress actions with task steps', () => {
    const action = parseHarnessAgentAction(
      JSON.stringify({
        type: 'progress',
        state: 'continue',
        message: 'Working on it',
        tasks: [
          {
            title: 'Index the notes',
            status: 'in_progress',
            steps: [{ title: 'Read the notes', status: 'done' }],
          },
        ],
      })
    )

    expect(action).toEqual({
      type: 'progress',
      state: 'continue',
      message: 'Working on it',
      tasks: [
        {
          id: '1',
          title: 'Index the notes',
          status: 'in_progress',
          steps: [{ id: '1-1', title: 'Read the notes', status: 'done' }],
        },
      ],
    })
  })

  it('parses a question action', () => {
    const action = parseHarnessAgentAction(
      JSON.stringify({
        type: 'progress',
        state: 'question',
        message: 'I need a decision',
        question: 'Which collection?',
        tasks: [],
      })
    )

    expect(action).toMatchObject({ state: 'question', question: 'Which collection?' })
  })

  it('parses a valid action when the model adds surrounding prose', () => {
    const action = parseHarnessAgentAction(
      'Sure! Here it is:\n```json\n{"type":"tool","name":"list_context"}\n```\n'
    )

    expect(action).toEqual({ type: 'tool', name: 'list_context' })
  })

  it('rejects a question without a question field', () => {
    expect(() =>
      parseHarnessAgentAction(
        JSON.stringify({ type: 'progress', state: 'question', message: 'hmm', tasks: [] })
      )
    ).toThrow(/must include a question/)
  })

  it('rejects unknown tools', () => {
    expect(() => parseHarnessAgentAction(JSON.stringify({ type: 'tool', name: 'rm_rf' }))).toThrow(
      /invalid harness tool/
    )
  })

  it('rejects a response without a type', () => {
    expect(() => parseHarnessAgentAction('{"hello":"world"}')).toThrow(/must be a JSON object/)
  })
})

describe('searchNotes', () => {
  it('searches titles and contents without case or accent sensitivity', () => {
    const notes = [
      note({ id: 'a', title: 'Receita de Pão', text: 'farinha e água' }),
      note({ id: 'b', title: 'Shopping', text: 'buy bread and pao' }),
      note({ id: 'c', title: 'Unrelated', text: 'nothing here' }),
    ]

    expect(
      searchNotes(notes, 'PAO')
        .map((match) => match.id)
        .sort()
    ).toEqual(['a', 'b'])
    expect(searchNotes(notes, 'farinha').map((match) => match.id)).toEqual(['a'])
  })

  it('returns a snippet around the match', () => {
    const notes = [note({ id: 'a', title: 'X', text: `${'z'.repeat(80)}needle${'y'.repeat(80)}` })]

    expect(searchNotes(notes, 'needle')[0].snippet).toContain('needle')
  })

  it('requires a query', () => {
    expect(() => searchNotes([], '   ')).toThrow(/Enter a title or text/)
  })
})

describe('executeHarnessTool', () => {
  it('lists collections, notes, sessions and artifacts', async () => {
    const { storage } = makeStorage([
      note({ id: 'a', title: 'One', tags: ['ideas', 'work'], text: 'hello' }),
      note({
        id: 'b',
        title: 'Artifact',
        tags: ['artifacts', sessionTagFor('session-1')],
        sessionId: 'session-1',
        text: '# Artifact\n\nbody',
      }),
    ])

    const result = JSON.parse(
      await executeHarnessTool(storage, 'session-1', { type: 'tool', name: 'list_context' })
    )

    expect(result.collections).toEqual(
      expect.arrayContaining([
        { name: 'ideas', count: 1 },
        { name: 'work', count: 1 },
        { name: 'artifacts', count: 1 },
      ])
    )
    expect(result.notes).toHaveLength(2)
    expect(result.sessions).toHaveLength(1)
    expect(result.artifacts).toEqual([{ path: 'b', title: 'Artifact' }])
  })

  it('reads and edits requested notes while rejecting stale content', async () => {
    const { storage } = makeStorage([note({ id: 'a', title: 'Recipe', text: 'flour' })])

    const read = JSON.parse(
      await executeHarnessTool(storage, 'session-1', {
        type: 'tool',
        name: 'read_note',
        idOrTitle: 'a',
      })
    )
    expect(read.text).toBe('flour')

    const edit = await executeHarnessTool(storage, 'session-1', {
      type: 'tool',
      name: 'edit_note',
      idOrTitle: 'a',
      expectedTitle: 'Recipe',
      expectedContent: 'flour',
      title: 'Recipe v2',
      content: 'flour and water',
    })
    expect(JSON.parse(edit)).toMatchObject({ title: 'Recipe v2', updated: true })

    await expect(
      executeHarnessTool(storage, 'session-1', {
        type: 'tool',
        name: 'edit_note',
        idOrTitle: 'a',
        expectedTitle: 'Recipe',
        expectedContent: 'stale',
        title: 'Nope',
        content: 'Nope',
      })
    ).rejects.toThrow(/changed since it was read/)
  })

  it('redirects an artifact edit to patch_artifact with the artifact id', async () => {
    const { storage } = makeStorage([
      note({
        id: 'artifact-1',
        title: 'Livros Lidos',
        tags: ['artifacts', sessionTagFor('session-1')],
        text: '# Livros Lidos\n\n1. Duna',
      }),
    ])

    await expect(
      executeHarnessTool(storage, 'session-1', {
        type: 'tool',
        name: 'edit_note',
        idOrTitle: 'artifact-1',
        expectedTitle: 'Livros Lidos',
        expectedContent: '# Livros Lidos\n\n1. Duna',
        title: 'Livros Lidos',
        content: '1. Duna',
      })
    ).rejects.toThrow(/Call patch_artifact with \{"path":"artifact-1"/)
  })

  it('patches an artifact addressed by its title, so the agent can recover', async () => {
    const { storage } = makeStorage([
      note({
        id: 'artifact-1',
        title: 'Livros Lidos',
        tags: ['artifacts', sessionTagFor('session-1')],
        text: '# Livros Lidos\n\n1. Duna',
      }),
    ])

    const result = await executeHarnessTool(storage, 'session-1', {
      type: 'tool',
      name: 'patch_artifact',
      path: 'Livros Lidos',
      findText: '# Livros Lidos\n\n',
      replaceText: '',
    })

    expect(JSON.parse(result)).toMatchObject({ path: 'artifact-1', updated: true })
    expect((await storage.listNotes())[0].text).toBe('1. Duna')
  })

  it('explains how to recover when no artifact matches the patch path', async () => {
    const { storage } = makeStorage([])

    await expect(
      executeHarnessTool(storage, 'session-1', {
        type: 'tool',
        name: 'patch_artifact',
        path: 'does-not-exist',
        findText: 'a',
        replaceText: 'b',
      })
    ).rejects.toThrow(/Call list_context/)
  })

  it('reports duplicate titles instead of guessing', async () => {
    const { storage } = makeStorage([
      note({ id: 'a', title: 'Same', text: '1' }),
      note({ id: 'b', title: 'Same', text: '2' }),
    ])

    await expect(
      executeHarnessTool(storage, 'session-1', {
        type: 'tool',
        name: 'read_note',
        idOrTitle: 'Same',
      })
    ).rejects.toThrow(/More than one note is titled/)
  })
})

describe('artifacts', () => {
  it('isolates session-tagged artifacts and restores their checkpoint', async () => {
    const { storage } = makeStorage([
      note({
        id: 'other',
        title: 'Other session',
        tags: ['artifacts', sessionTagFor('session-2')],
        sessionId: 'session-2',
        text: '# Other\n\nbody',
      }),
    ])

    const created = await createHarnessArtifact(storage, 'session-1', 'Plan', 'first version')
    expect(created.title).toBe('Plan')

    let listed = await listHarnessArtifacts(storage, 'session-1')
    expect(listed.map((artifact) => artifact.title)).toEqual(['Plan'])

    const checkpoint = await createHarnessCheckpoint(storage, 'session-1', 'Before edit')

    await patchHarnessArtifact(
      storage,
      'session-1',
      created.path,
      'first version',
      'second version'
    )
    listed = await listHarnessArtifacts(storage, 'session-1')
    expect(listed[0].content).toContain('second version')

    await createHarnessArtifact(storage, 'session-1', 'Extra', 'to be removed')
    expect((await listHarnessArtifacts(storage, 'session-1')).length).toBe(2)

    await restoreHarnessCheckpoint(storage, 'session-1', checkpoint)

    listed = await listHarnessArtifacts(storage, 'session-1')
    expect(listed).toHaveLength(1)
    expect(listed[0].content).toContain('first version')
    // the other session's artifact is untouched
    expect(
      (await listHarnessArtifacts(storage, 'session-2')).map((artifact) => artifact.title)
    ).toEqual(['Other'])
  })

  it('rejects ambiguous patches', async () => {
    const { storage } = makeStorage([])
    const artifact = await createHarnessArtifact(storage, 'session-1', 'Notes', 'todo\ntodo\n')

    await expect(
      patchHarnessArtifact(storage, 'session-1', artifact.path, 'todo', 'done')
    ).rejects.toThrow(/exactly one existing text range/)
  })

  it('requires a non-empty patch match', async () => {
    const { storage } = makeStorage([])
    const artifact = await createHarnessArtifact(storage, 'session-1', 'Notes', 'body')

    await expect(
      patchHarnessArtifact(storage, 'session-1', artifact.path, '', 'x')
    ).rejects.toThrow(/non-empty text match/)
  })

  it('requires a title', async () => {
    const { storage } = makeStorage([])

    await expect(createHarnessArtifact(storage, 'session-1', '   ', 'x')).rejects.toThrow(
      /title is required/
    )
  })
})

describe('normalizeHarnessState', () => {
  it('returns the default state for junk input', () => {
    expect(normalizeHarnessState(null)).toEqual(createDefaultHarnessState())
    expect(normalizeHarnessState({ status: 'nope' }).status).toBe('idle')
  })

  it('keeps a valid persisted state', () => {
    const state = normalizeHarnessState({
      enabled: false,
      status: 'waiting',
      goal: 'Do the thing',
      question: 'Which one?',
      tasks: [{ title: 'T', status: 'done', steps: [{ title: 'S', status: 'in_progress' }] }],
      selectedArtifactPaths: ['a'],
      checkpoints: [{ id: 'c1', label: 'L', createdAt: '2026-02-03', artifacts: [] }],
    })

    expect(state).toEqual({
      enabled: false,
      status: 'waiting',
      goal: 'Do the thing',
      question: 'Which one?',
      tasks: [
        {
          id: '1',
          title: 'T',
          status: 'done',
          steps: [{ id: '1-1', title: 'S', status: 'in_progress' }],
        },
      ],
      selectedArtifactPaths: ['a'],
      checkpoints: [{ id: 'c1', label: 'L', createdAt: '2026-02-03', artifacts: [] }],
    })
  })
})

describe('user note that is an artifact', () => {
  it('edits a user artifact note by title when the agent retries with patch_artifact', async () => {
    const { storage } = makeStorage([
      note({
        id: 'livros-1',
        title: 'Livros Lidos',
        tags: ['artifacts', sessionTagFor('session-1')],
        text: '# Livros Lidos\n\n1. Duna\n2. Fundação',
        date: '2026-02-01',
      }),
    ])

    // 1. the agent tries the normal note edit and is told exactly how to recover
    const failure = await executeHarnessTool(storage, 'session-1', {
      type: 'tool',
      name: 'edit_note',
      idOrTitle: 'Livros Lidos',
      expectedTitle: 'Livros Lidos',
      expectedContent: '# Livros Lidos\n\n1. Duna\n2. Fundação',
      title: 'Livros Lidos',
      content: '1. Duna\n2. Fundação\n\nRegis',
    }).catch((error: Error) => error.message)

    expect(failure).toContain('patch_artifact')
    expect(failure).toContain('"path":"livros-1"')

    // 2. the retry with the artifact tool succeeds and applies both requested changes
    await executeHarnessTool(storage, 'session-1', {
      type: 'tool',
      name: 'patch_artifact',
      path: 'livros-1',
      findText: '# Livros Lidos\n\n1. Duna\n2. Fundação',
      replaceText: '1. Duna\n2. Fundação\n\nRegis',
    })

    const updated = (await storage.listNotes())[0]
    expect(updated.text).not.toContain('# Livros Lidos')
    expect(updated.text).toContain('Regis')
    // the note keeps its identity and its session tag
    expect(updated.id).toBe('livros-1')
    expect(updated.tags).toContain(sessionTagFor('session-1'))
  })
})

describe('multiple actions in one reply', () => {
  // Regression: a real run returned several concatenated actions in a single reply.
  // The parser used to keep only the first one and silently drop the rest, so tools
  // never ran and the agent loop spun until it errored out.
  const concatenatedIteration1 = `{"type":"tool","name":"search_notes","query":"journals 2026 journal 2026 diário 2026"}{"type":"tool","name":"list_context"}{"type":"progress","state":"continue","message":"Vou localizar seus journals de 2026, ler as entradas relevantes e sintetizar acontecimentos, dificuldades, progresso e conquistas.","tasks":[{"title":"Localizar journals de 2026","status":"in_progress","steps":[{"title":"Pesquisar notas relacionadas a journals de 2026","status":"in_progress"},{"title":"Identificar e ler as entradas relevantes","status":"pending"}]},{"title":"Preparar resumo completo","status":"pending","steps":[{"title":"Organizar acontecimentos, dificuldades, progresso e vitórias","status":"pending"},{"title":"Entregar a síntese em português","status":"pending"}]}]}{"type":"tool","name":"search_notes","query":"2026"}{"type":"tool","name":"search_notes","query":"journal"}{"type":"progress","state":"question","message":"Não consegui identificar quais notas contêm seus journals de 2026. Você pode me informar os títulos das notas ou colar aqui as entradas que quer incluir?","question":"Quais são os títulos das notas dos seus journals de 2026, ou você pode colar aqui as entradas?","tasks":[{"title":"Localizar journals de 2026","status":"in_progress","steps":[{"title":"Pesquisar notas relacionadas a journals de 2026","status":"done"},{"title":"Identificar e ler as entradas relevantes","status":"pending"}]},{"title":"Preparar resumo completo","status":"pending","steps":[{"title":"Organizar acontecimentos, dificuldades, progresso e vitórias","status":"pending"},{"title":"Entregar a síntese em português","status":"pending"}]}]}`
  const concatenatedIteration2 = `{"type":"progress","state":"continue","message":"Encontrei journals de 2026 e vou reunir as entradas para montar um resumo cronológico, destacando acontecimentos, dificuldades, progresso e conquistas. A busca inicial mostrou apenas parte dos registros; vou localizar e ler o conjunto antes de sintetizar.","tasks":[{"title":"Localizar todos os journals de 2026","status":"in_progress","steps":[{"title":"Buscar entradas marcadas como journal de 2026","status":"done"},{"title":"Identificar o conjunto completo de entradas","status":"in_progress"}]},{"title":"Ler e sintetizar os registros","status":"pending","steps":[{"title":"Reunir acontecimentos, desafios e mudanças ao longo do ano","status":"pending"},{"title":"Redigir um resumo completo em português","status":"pending"}]}]}{"type":"tool","name":"list_context"}{"type":"tool","name":"list_context"}{"type":"tool","name":"list_context"}`

  // The model glues actions together persistently. Rejecting each reply stalls the
  // run and executes nothing, so the first valid action is used and the rest dropped.
  it('uses the first action of a batched reply and ignores the rest', () => {
    const parsed = parseHarnessAgentActionDetailed(concatenatedIteration1)

    expect(parsed.action).toEqual({
      type: 'tool',
      name: 'search_notes',
      query: 'journals 2026 journal 2026 diário 2026',
    })
    expect(parsed.ignoredCount).toBeGreaterThan(0)
  })

  it('uses the first action of the second real reply too', () => {
    const parsed = parseHarnessAgentActionDetailed(concatenatedIteration2)

    expect(parsed.action).toMatchObject({ type: 'progress', state: 'continue' })
    expect(parsed.ignoredCount).toBeGreaterThan(0)
  })

  it('reports no ignored actions for a clean single reply', () => {
    expect(parseHarnessAgentActionDetailed('{"type":"tool","name":"list_context"}')).toEqual({
      action: { type: 'tool', name: 'list_context' },
      ignoredCount: 0,
    })
  })

  it('skips a leading fragment that is not a usable action', () => {
    // a bare object with no type must not win over the real action that follows
    const parsed = parseHarnessAgentActionDetailed(
      '{"hello":"world"}{"type":"tool","name":"list_context"}'
    )

    expect(parsed.action).toEqual({ type: 'tool', name: 'list_context' })
  })

  it('still parses a single action with trailing prose', () => {
    expect(
      parseHarnessAgentAction('{"type":"tool","name":"list_context"} hope that helps')
    ).toEqual({ type: 'tool', name: 'list_context' })
  })

  it('still parses a fenced single action', () => {
    expect(
      parseHarnessAgentAction(
        '```json\n{"type":"progress","state":"complete","message":"done","tasks":[]}\n```'
      )
    ).toMatchObject({ state: 'complete' })
  })
})

describe('default harness state', () => {
  // Regression: the default state was a shared constant whose arrays leaked into
  // every session, so a new session could inherit another session's tasks and
  // revert history (and the arrays kept growing for the life of the page).
  it('returns independent arrays on every call', () => {
    const first = createDefaultHarnessState()
    const second = createDefaultHarnessState()

    expect(first.tasks).not.toBe(second.tasks)
    expect(first.checkpoints).not.toBe(second.checkpoints)
    expect(first.selectedArtifactPaths).not.toBe(second.selectedArtifactPaths)
  })

  it('does not leak mutations into later states', () => {
    const first = createDefaultHarnessState()
    first.tasks.push({ id: '1', title: 'leak', status: 'pending', steps: [] })
    first.checkpoints.push({ id: 'c', label: 'leak', createdAt: '2026-02-03', artifacts: [] })
    first.selectedArtifactPaths.push('leak')

    const second = createDefaultHarnessState()

    expect(second.tasks).toEqual([])
    expect(second.checkpoints).toEqual([])
    expect(second.selectedArtifactPaths).toEqual([])
  })

  it('does not leak mutations through normalizeHarnessState', () => {
    const normalized = normalizeHarnessState(undefined)
    normalized.checkpoints.push({
      id: 'c',
      label: 'leak',
      createdAt: '2026-02-03',
      artifacts: [],
    })

    expect(createDefaultHarnessState().checkpoints).toEqual([])
  })
})

describe('list_ai_instructions', () => {
  it('returns every AI Instructions note with its full text', async () => {
    const { storage } = makeStorage([
      note({
        id: 'i1',
        title: 'House style',
        tags: [AI_INSTRUCTIONS_TAG],
        text: 'Always answer in Portuguese.',
      }),
      note({
        id: 'i2',
        title: 'Tone',
        tags: [AI_INSTRUCTIONS_TAG],
        text: 'Be concise.',
      }),
      note({ id: 'n1', title: 'Ordinary note', tags: ['ideas'], text: 'not an instruction' }),
    ])

    const instructions = JSON.parse(
      await executeHarnessTool(storage, 'session-1', { type: 'tool', name: 'list_ai_instructions' })
    )

    expect(instructions).toHaveLength(2)
    expect(instructions.map((item: { title: string }) => item.title).sort()).toEqual([
      'House style',
      'Tone',
    ])
    expect(instructions[0].instruction).toBeTruthy()
  })

  it('still recognizes notes tagged with the legacy prompts tag', async () => {
    const { storage } = makeStorage([
      note({
        id: 'i1',
        title: 'Old instruction',
        tags: [LEGACY_AI_INSTRUCTION_TAG],
        text: 'Legacy rule.',
      }),
    ])

    const instructions = JSON.parse(
      await executeHarnessTool(storage, 'session-1', { type: 'tool', name: 'list_ai_instructions' })
    )

    expect(instructions).toHaveLength(1)
    expect(instructions[0].instruction).toBe('Legacy rule.')
  })

  it('is a recognized tool action', () => {
    expect(parseHarnessAgentAction('{"type":"tool","name":"list_ai_instructions"}')).toEqual({
      type: 'tool',
      name: 'list_ai_instructions',
    })
  })
})

describe('AI Skills tools', () => {
  const skillNote = (id: string, title: string, text: string, slug?: string) =>
    note({
      id,
      title,
      tags: [AI_SKILLS_TAG],
      text,
      ...(slug ? { skillSlug: slug } : {}),
    })

  it('lists skills with their slug, title and description', async () => {
    const { storage } = makeStorage([
      skillNote('s1', 'Code review', 'Review the diff and report risks.', 'review'),
      note({ id: 'n1', title: 'Ordinary', tags: ['ideas'], text: 'x' }),
    ])

    const skills = JSON.parse(
      await executeHarnessTool(storage, 'session-1', { type: 'tool', name: 'list_skills' })
    )

    expect(skills).toEqual([
      {
        slug: 'review',
        title: 'Code review',
        description: 'Review the diff and report risks.',
      },
    ])
  })

  it('derives a slug from the title when the note has none', async () => {
    const { storage } = makeStorage([skillNote('s1', 'Weekly Planner', 'Plan my week.')])

    const skills = JSON.parse(
      await executeHarnessTool(storage, 'session-1', { type: 'tool', name: 'list_skills' })
    )

    expect(skills[0].slug).toBe('weekly-planner')
  })

  it('reads a skill so the agent can follow it', async () => {
    const { storage } = makeStorage([
      skillNote('s1', 'Code review', '1. Read the diff\n2. List risks', 'review'),
    ])

    const skill = JSON.parse(
      await executeHarnessTool(storage, 'session-1', {
        type: 'tool',
        name: 'read_skill',
        slug: 'review',
      })
    )

    expect(skill).toMatchObject({ slug: 'review', title: 'Code review' })
    expect(skill.instructions).toContain('List risks')
  })

  it('accepts a leading slash when reading a skill', async () => {
    const { storage } = makeStorage([skillNote('s1', 'Code review', 'body', 'review')])

    await expect(
      executeHarnessTool(storage, 'session-1', {
        type: 'tool',
        name: 'read_skill',
        slug: '/review',
      })
    ).resolves.toContain('review')
  })

  it('points at list_skills when the skill does not exist', async () => {
    const { storage } = makeStorage([])

    await expect(
      executeHarnessTool(storage, 'session-1', {
        type: 'tool',
        name: 'read_skill',
        slug: 'nope',
      })
    ).rejects.toThrow(/Call list_skills/)
  })

  it('creates a skill tagged as an AI Skill', async () => {
    const { storage, notes } = makeStorage([])

    const created = JSON.parse(
      await executeHarnessTool(storage, 'session-1', {
        type: 'tool',
        name: 'create_skill',
        skillName: 'Weekly Planner',
        description: 'Plan my week',
        content: '1. Gather todos',
      })
    )

    expect(created.slug).toBe('weekly-planner')
    expect(notes[0].tags).toEqual([AI_SKILLS_TAG])

    const skills = JSON.parse(
      await executeHarnessTool(storage, 'session-1', { type: 'tool', name: 'list_skills' })
    )
    expect(skills[0].title).toBe('Weekly Planner')
  })

  it('refuses to create a skill that already exists', async () => {
    const { storage } = makeStorage([skillNote('s1', 'Code review', 'body', 'review')])

    await expect(
      executeHarnessTool(storage, 'session-1', {
        type: 'tool',
        name: 'create_skill',
        skillName: 'Code review',
        description: 'dup',
        content: 'body',
      })
    ).rejects.toThrow(/already exists/)
  })

  it('patches a skill exactly once', async () => {
    const { storage } = makeStorage([
      skillNote('s1', 'Code review', 'Step one. Step two.', 'review'),
    ])

    await executeHarnessTool(storage, 'session-1', {
      type: 'tool',
      name: 'patch_skill',
      slug: 'review',
      findText: 'Step two.',
      replaceText: 'Step three.',
    })

    const skills = JSON.parse(
      await executeHarnessTool(storage, 'session-1', { type: 'tool', name: 'list_skills' })
    )
    expect(skills).toHaveLength(1)

    const skill = JSON.parse(
      await executeHarnessTool(storage, 'session-1', {
        type: 'tool',
        name: 'read_skill',
        slug: 'review',
      })
    )
    expect(skill.instructions).toBe('Step one. Step three.')
  })

  it('rejects an ambiguous skill patch', async () => {
    const { storage } = makeStorage([skillNote('s1', 'Code review', 'same same', 'review')])

    await expect(
      executeHarnessTool(storage, 'session-1', {
        type: 'tool',
        name: 'patch_skill',
        slug: 'review',
        findText: 'same',
        replaceText: 'different',
      })
    ).rejects.toThrow(/exactly one existing text range/)
  })

  it('parses each skill action', () => {
    expect(parseHarnessAgentAction('{"type":"tool","name":"list_skills"}')).toEqual({
      type: 'tool',
      name: 'list_skills',
    })
    expect(parseHarnessAgentAction('{"type":"tool","name":"read_skill","slug":"review"}')).toEqual({
      type: 'tool',
      name: 'read_skill',
      slug: 'review',
    })
    expect(
      parseHarnessAgentAction(
        '{"type":"tool","name":"create_skill","skillName":"A","description":"B","content":"C"}'
      )
    ).toMatchObject({ name: 'create_skill', skillName: 'A' })
    expect(
      parseHarnessAgentAction(
        '{"type":"tool","name":"patch_skill","slug":"a","findText":"b","replaceText":"c"}'
      )
    ).toMatchObject({ name: 'patch_skill', slug: 'a' })
  })
})

describe('read_ai_instruction', () => {
  const instruction = (id: string, title: string, text: string, tags = [AI_INSTRUCTIONS_TAG]) =>
    note({ id, title, tags, text })

  it('reads an instruction by id and returns its full text', async () => {
    const { storage } = makeStorage([
      instruction('i1', 'House style', 'Always answer in Portuguese.'),
      instruction('i2', 'Tone', 'Be concise.'),
    ])

    const result = JSON.parse(
      await executeHarnessTool(storage, 'session-1', {
        type: 'tool',
        name: 'read_ai_instruction',
        idOrTitle: 'i2',
      })
    )

    expect(result).toEqual({ id: 'i2', title: 'Tone', instruction: 'Be concise.' })
  })

  it('reads an instruction by its exact title', async () => {
    const { storage } = makeStorage([instruction('i1', 'House style', 'Rule.')])

    const result = JSON.parse(
      await executeHarnessTool(storage, 'session-1', {
        type: 'tool',
        name: 'read_ai_instruction',
        idOrTitle: 'House style',
      })
    )

    expect(result.instruction).toBe('Rule.')
  })

  it('accepts a legacy prompts-tagged note', async () => {
    const { storage } = makeStorage([
      instruction('i1', 'Old rule', 'Legacy text.', [LEGACY_AI_INSTRUCTION_TAG]),
    ])

    const result = JSON.parse(
      await executeHarnessTool(storage, 'session-1', {
        type: 'tool',
        name: 'read_ai_instruction',
        idOrTitle: 'i1',
      })
    )

    expect(result.instruction).toBe('Legacy text.')
  })

  it('never returns an ordinary note, even when the id matches', async () => {
    const { storage } = makeStorage([
      note({ id: 'n1', title: 'Ordinary', tags: ['ideas'], text: 'not an instruction' }),
    ])

    // the note exists but is not an instruction, so nothing is readable
    await expect(
      executeHarnessTool(storage, 'session-1', {
        type: 'tool',
        name: 'read_ai_instruction',
        idOrTitle: 'n1',
      })
    ).rejects.toThrow(/no AI Instructions notes yet/i)
  })

  it('never returns an ordinary note when instructions do exist', async () => {
    const { storage } = makeStorage([
      instruction('i1', 'House style', 'Rule.'),
      note({ id: 'n1', title: 'Ordinary', tags: ['ideas'], text: 'not an instruction' }),
    ])

    await expect(
      executeHarnessTool(storage, 'session-1', {
        type: 'tool',
        name: 'read_ai_instruction',
        idOrTitle: 'n1',
      })
    ).rejects.toThrow(/No AI Instruction matched/)
  })

  it('asks for list_ai_instructions when nothing matches', async () => {
    const { storage } = makeStorage([instruction('i1', 'House style', 'Rule.')])

    await expect(
      executeHarnessTool(storage, 'session-1', {
        type: 'tool',
        name: 'read_ai_instruction',
        idOrTitle: 'missing',
      })
    ).rejects.toThrow(/Call list_ai_instructions/)
  })

  it('explains when there are no instructions at all', async () => {
    const { storage } = makeStorage([])

    await expect(
      executeHarnessTool(storage, 'session-1', {
        type: 'tool',
        name: 'read_ai_instruction',
        idOrTitle: 'anything',
      })
    ).rejects.toThrow(/no AI Instructions notes yet/i)
  })

  it('keeps list_ai_instructions returning the full text for completeness', async () => {
    const { storage } = makeStorage([instruction('i1', 'House style', 'Always answer in PT.')])

    const listed = JSON.parse(
      await executeHarnessTool(storage, 'session-1', { type: 'tool', name: 'list_ai_instructions' })
    )

    expect(listed[0]).toMatchObject({ id: 'i1', title: 'House style' })
    expect(listed[0].instruction).toBe('Always answer in PT.')
  })

  it('parses the read action', () => {
    expect(
      parseHarnessAgentAction('{"type":"tool","name":"read_ai_instruction","idOrTitle":"i1"}')
    ).toEqual({ type: 'tool', name: 'read_ai_instruction', idOrTitle: 'i1' })
  })
})

describe('a real batched reply from a running session', () => {
  // Copied verbatim from a session that failed after five retries: the model glued
  // ten actions together every single time and nothing ever executed.
  const realBatchedReply =
    '{"type":"tool","name":"list_ai_instructions"}' +
    '{"type":"tool","name":"read_ai_instruction","idOrTitle":"22087eb4-67a3-068f-35c4-3257a31eeedb"}' +
    '{"type":"progress","state":"continue","message":"Vou localizar seus registros de corrida deste ano e contar os dias com atividade.","tasks":[{"title":"Localizar registros de corrida deste ano","status":"in_progress","steps":[{"title":"Buscar notas relacionadas a corridas","status":"pending"}]}]}' +
    '{"type":"tool","name":"search_notes","query":"corrida correr corrida"}' +
    '{"type":"tool","name":"search_notes","query":"running run ran"}' +
    '{"type":"tool","name":"list_context"}' +
    '{"type":"tool","name":"search_notes","query":"treino corrida"}' +
    '{"type":"tool","name":"search_notes","query":"corrida janeiro fevereiro"}' +
    '{"type":"tool","name":"list_context"}' +
    '{"type":"progress","state":"question","message":"Nao consigo identificar os registros.","question":"Onde estao seus registros?"}'

  it('yields the first action so the run makes progress', () => {
    const parsed = parseHarnessAgentActionDetailed(realBatchedReply)

    expect(parsed.action).toEqual({ type: 'tool', name: 'list_ai_instructions' })
    // nine more actions were sent and dropped
    expect(parsed.ignoredCount).toBe(9)
  })

  it('executes the first action end to end', async () => {
    const { storage } = makeStorage([
      note({
        id: 'i1',
        title: 'House style',
        tags: [AI_INSTRUCTIONS_TAG],
        text: 'Be concise.',
      }),
    ])

    const result = await executeHarnessTool(storage, 'session-1', {
      type: 'tool',
      name: 'list_ai_instructions',
    })

    expect(JSON.parse(result)).toHaveLength(1)
  })
})

describe('searchNotesResult', () => {
  it('reports how many matches exist so the model knows it is not missing any', () => {
    const notes = [
      note({ id: 'a', title: 'Run 1', text: 'ran today' }),
      note({ id: 'b', title: 'Run 2', text: 'ran again' }),
    ]

    const result = searchNotesResult(notes, 'ran')

    expect(result.totalMatches).toBe(2)
    expect(result.returned).toBe(2)
    expect(result.truncated).toBe(false)
  })

  it('flags truncation when there are more matches than returned', () => {
    const notes = Array.from({ length: 14 }, (_, index) =>
      note({ id: `n${index}`, title: `Run ${index}`, text: 'ran today' })
    )

    const result = searchNotesResult(notes, 'ran')

    expect(result.totalMatches).toBe(14)
    expect(result.returned).toBe(10)
    expect(result.truncated).toBe(true)
    expect(result.matches).toHaveLength(10)
  })

  it('surfaces the totals through the tool response', async () => {
    const { storage } = makeStorage([
      note({ id: 'a', title: 'Run 1', text: 'ran' }),
      note({ id: 'b', title: 'Run 2', text: 'ran' }),
    ])

    const payload = JSON.parse(
      await executeHarnessTool(storage, 'session-1', {
        type: 'tool',
        name: 'search_notes',
        query: 'ran',
      })
    )

    expect(payload.totalMatches).toBe(2)
    expect(payload.truncated).toBe(false)
  })

  it('reports zero matches without throwing', async () => {
    const { storage } = makeStorage([note({ id: 'a', title: 'X', text: 'nothing' })])

    const payload = JSON.parse(
      await executeHarnessTool(storage, 'session-1', {
        type: 'tool',
        name: 'search_notes',
        query: 'zzz',
      })
    )

    expect(payload.totalMatches).toBe(0)
    expect(payload.matches).toEqual([])
  })
})
