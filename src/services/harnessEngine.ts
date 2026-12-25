import uuid from 'react-uuid'
import { getTags, isJsonString } from '../utils'
import type { HarnessTask } from '../pages/Dashboard/types/chat'
import {
  AI_SKILLS_TAG,
  ARTIFACTS_TAG,
  collectAISkills,
  createSkillSlug,
  findAISkillBySlug,
  isAIInstructionsTag,
  isHarnessSessionTag,
  parseNoteContent,
  sessionTagFor,
} from '../pages/Dashboard/utils/cardUtils'

export type HarnessStatus = 'idle' | 'running' | 'waiting' | 'paused' | 'completed' | 'error'

export interface HarnessSessionState {
  enabled: boolean
  status: HarnessStatus
  goal: string
  tasks: HarnessTask[]
  question?: string
  selectedArtifactPaths: string[]
  checkpoints: HarnessCheckpoint[]
}

export interface HarnessCheckpoint {
  id: string
  label: string
  createdAt: string
  artifacts: HarnessArtifact[]
}

export interface HarnessArtifact {
  path: string
  title: string
  content: string
}

export interface HarnessNote {
  id: string
  title: string
  text: string
  tags: string[]
  date: string
  emoji?: string
  sessionId?: string
  /** Present on AI Skills: the `/slug` used to reference the skill. */
  skillSlug?: string
  description?: string
}

/**
 * Storage the harness reads and writes through. The browser implementation is
 * backed by Firestore, but the engine only depends on this port so it stays
 * testable without a database.
 */
export interface HarnessStorage {
  listNotes: () => Promise<HarnessNote[]>
  /**
   * Optional hook fired after the harness mutates notes, so the UI can refresh
   * its in-memory copy. Without it, notes written straight to the database stay
   * invisible until the next manual reload.
   */
  onNotesChanged?: () => void | Promise<void>
  listSessions: () => Promise<
    { id: string; title: string; model: string; updatedAt: string; messages: number }[]
  >
  createNote: (note: {
    title: string
    text: string
    tags: string[]
    date?: string
    emoji?: string
    sessionId: string
    skillSlug?: string
    description?: string
  }) => Promise<HarnessNote>
  updateNote: (
    id: string,
    update: {
      title?: string
      text?: string
      tags?: string[]
      skillSlug?: string
      description?: string
    }
  ) => Promise<HarnessNote>
  deleteNote: (id: string) => Promise<void>
  currentDate: () => string
}

export type HarnessAgentAction =
  | { type: 'tool'; name: 'list_context' }
  | { type: 'tool'; name: 'list_ai_instructions' }
  | { type: 'tool'; name: 'read_ai_instruction'; idOrTitle: string }
  | { type: 'tool'; name: 'list_skills' }
  | { type: 'tool'; name: 'read_skill'; slug: string }
  | {
      type: 'tool'
      name: 'create_skill'
      skillName: string
      description: string
      content: string
    }
  | {
      type: 'tool'
      name: 'patch_skill'
      slug: string
      findText: string
      replaceText: string
    }
  | { type: 'tool'; name: 'search_notes'; query: string }
  | { type: 'tool'; name: 'read_note'; idOrTitle: string }
  | {
      type: 'tool'
      name: 'edit_note'
      idOrTitle: string
      expectedTitle: string
      expectedContent: string
      title: string
      content: string
    }
  | { type: 'tool'; name: 'create_artifact'; title: string; content: string }
  | {
      type: 'tool'
      name: 'patch_artifact'
      path: string
      findText: string
      replaceText: string
    }
  | {
      type: 'progress'
      state: 'continue' | 'question' | 'complete'
      message: string
      tasks: HarnessTask[]
      question?: string
    }

/**
 * A fresh, independent default state.
 *
 * This is a factory rather than a shared constant: the state holds arrays, and a
 * shared constant would leak them into every session (the same array instance
 * would be appended to by every run, so a "new" session could inherit another
 * session's tasks or checkpoints).
 */
export const createDefaultHarnessState = (): HarnessSessionState => ({
  enabled: true,
  status: 'idle',
  goal: '',
  tasks: [],
  selectedArtifactPaths: [],
  checkpoints: [],
})

/** @deprecated Use createDefaultHarnessState() to avoid sharing array state. */
export const DEFAULT_HARNESS_STATE: HarnessSessionState = createDefaultHarnessState()

const isRecord = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value)

const isTaskStatus = (value: unknown): value is HarnessTask['status'] =>
  value === 'pending' || value === 'in_progress' || value === 'done'

const parseTasks = (value: unknown): HarnessTask[] => {
  if (value === undefined) {
    return []
  }

  if (!Array.isArray(value) || value.length > 20) {
    throw new Error('Harness response tasks must be an array with no more than 20 tasks.')
  }

  return value.map((taskValue, taskIndex) => {
    if (!isRecord(taskValue) || typeof taskValue.title !== 'string') {
      throw new Error(`Harness task ${taskIndex + 1} must have a title.`)
    }

    if (!Array.isArray(taskValue.steps) || taskValue.steps.length > 20) {
      throw new Error(`Harness task ${taskIndex + 1} must have a steps array.`)
    }

    const status = taskValue.status === undefined ? 'pending' : taskValue.status
    if (!isTaskStatus(status)) {
      throw new Error(`Harness task ${taskIndex + 1} has an invalid status.`)
    }

    const steps = taskValue.steps.map((stepValue, stepIndex) => {
      if (!isRecord(stepValue) || typeof stepValue.title !== 'string') {
        throw new Error(`Harness step ${taskIndex + 1}.${stepIndex + 1} must have a title.`)
      }

      const stepStatus = stepValue.status === undefined ? 'pending' : stepValue.status
      if (!isTaskStatus(stepStatus)) {
        throw new Error(`Harness step ${taskIndex + 1}.${stepIndex + 1} has an invalid status.`)
      }

      return {
        id: `${taskIndex + 1}-${stepIndex + 1}`,
        title: stepValue.title,
        status: stepStatus,
      }
    })

    return {
      id: `${taskIndex + 1}`,
      title: taskValue.title,
      status,
      steps,
    }
  })
}

/**
 * Reads every top-level JSON object from the agent reply.
 *
 * Models sometimes concatenate several actions instead of sending one. Scanning
 * for balanced objects (instead of stopping at the first one) lets the caller
 * detect that and report it, rather than silently dropping every action but the
 * first.
 */
const parseJsonObjects = (output: string): unknown[] => {
  const trimmed = output.trim()
  const withoutFence = trimmed.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '')

  try {
    const parsed = JSON.parse(withoutFence)

    return [parsed]
  } catch {
    // Fall through to the scanner below.
  }

  const objects: unknown[] = []
  let depth = 0
  let start = -1
  let inString = false
  let escaped = false

  for (let index = 0; index < withoutFence.length; index += 1) {
    const character = withoutFence[index]

    if (inString) {
      if (escaped) {
        escaped = false
      } else if (character === '\\') {
        escaped = true
      } else if (character === '"') {
        inString = false
      }
      continue
    }

    if (character === '"') {
      inString = true
      continue
    }

    if (character === '{') {
      if (depth === 0) {
        start = index
      }
      depth += 1
      continue
    }

    if (character === '}') {
      depth -= 1

      if (depth === 0 && start >= 0) {
        try {
          objects.push(JSON.parse(withoutFence.slice(start, index + 1)))
        } catch {
          // Ignore the fragment and keep scanning for the next complete object.
        }

        start = -1
      } else if (depth < 0) {
        depth = 0
        start = -1
      }
    }
  }

  return objects
}

const parseJsonResponse = (output: string): unknown => {
  const objects = parseJsonObjects(output)

  if (objects.length === 0) {
    throw new Error(
      'The agent returned invalid harness JSON. Reply with exactly one JSON object and no surrounding prose.'
    )
  }

  if (objects.length > 1) {
    throw new Error(
      `The agent returned ${objects.length} actions in one reply. Reply with exactly one JSON object.`
    )
  }

  return objects[0]
}

export interface ParsedHarnessAction {
  action: HarnessAgentAction
  /** Extra actions the model glued on. They are ignored, never executed. */
  ignoredCount: number
}

/**
 * Reads the agent's reply as a single action.
 *
 * Models frequently glue several actions into one reply. Rejecting the whole reply
 * makes the run stall without ever executing anything, so instead the first valid
 * action is used and the extras are reported as ignored. The stream is still
 * consumed strictly in order, so a batched reply cannot skip ahead.
 */
export function parseHarnessAgentActionDetailed(output: string): ParsedHarnessAction {
  const objects = parseJsonObjects(output)

  if (objects.length === 0) {
    throw new Error(
      'The agent returned invalid harness JSON. Reply with exactly one JSON object and no surrounding prose.'
    )
  }

  let firstError: unknown = null

  for (let index = 0; index < objects.length; index += 1) {
    try {
      const action = parseSingleAction(objects[index])

      return { action, ignoredCount: objects.length - index - 1 }
    } catch (error) {
      if (!firstError) {
        firstError = error
      }
    }
  }

  throw firstError instanceof Error
    ? firstError
    : new Error('The agent reply did not contain a usable action.')
}

export function parseHarnessAgentAction(output: string): HarnessAgentAction {
  return parseHarnessAgentActionDetailed(output).action
}

function parseSingleAction(value: unknown): HarnessAgentAction {
  if (!isRecord(value) || typeof value.type !== 'string') {
    throw new Error('The agent response must be a JSON object with a type.')
  }

  if (value.type === 'tool') {
    if (value.name === 'list_context') {
      return { type: 'tool', name: 'list_context' }
    }

    if (value.name === 'list_ai_instructions') {
      return { type: 'tool', name: 'list_ai_instructions' }
    }

    if (value.name === 'read_ai_instruction' && typeof value.idOrTitle === 'string') {
      return { type: 'tool', name: 'read_ai_instruction', idOrTitle: value.idOrTitle }
    }

    if (value.name === 'list_skills') {
      return { type: 'tool', name: 'list_skills' }
    }

    if (value.name === 'read_skill' && typeof value.slug === 'string') {
      return { type: 'tool', name: 'read_skill', slug: value.slug }
    }

    if (
      value.name === 'create_skill' &&
      typeof value.skillName === 'string' &&
      typeof value.description === 'string' &&
      typeof value.content === 'string'
    ) {
      return {
        type: 'tool',
        name: 'create_skill',
        skillName: value.skillName,
        description: value.description,
        content: value.content,
      }
    }

    if (
      value.name === 'patch_skill' &&
      typeof value.slug === 'string' &&
      typeof value.findText === 'string' &&
      typeof value.replaceText === 'string'
    ) {
      return {
        type: 'tool',
        name: 'patch_skill',
        slug: value.slug,
        findText: value.findText,
        replaceText: value.replaceText,
      }
    }

    if (value.name === 'search_notes' && typeof value.query === 'string') {
      return { type: 'tool', name: 'search_notes', query: value.query }
    }

    if (value.name === 'read_note' && typeof value.idOrTitle === 'string') {
      return { type: 'tool', name: 'read_note', idOrTitle: value.idOrTitle }
    }

    if (
      value.name === 'edit_note' &&
      typeof value.idOrTitle === 'string' &&
      typeof value.expectedTitle === 'string' &&
      typeof value.expectedContent === 'string' &&
      typeof value.title === 'string' &&
      typeof value.content === 'string'
    ) {
      return {
        type: 'tool',
        name: 'edit_note',
        idOrTitle: value.idOrTitle,
        expectedTitle: value.expectedTitle,
        expectedContent: value.expectedContent,
        title: value.title,
        content: value.content,
      }
    }

    if (
      value.name === 'create_artifact' &&
      typeof value.title === 'string' &&
      typeof value.content === 'string'
    ) {
      return {
        type: 'tool',
        name: 'create_artifact',
        title: value.title,
        content: value.content,
      }
    }

    if (
      value.name === 'patch_artifact' &&
      typeof value.path === 'string' &&
      typeof value.findText === 'string' &&
      typeof value.replaceText === 'string'
    ) {
      return {
        type: 'tool',
        name: 'patch_artifact',
        path: value.path,
        findText: value.findText,
        replaceText: value.replaceText,
      }
    }

    throw new Error(`The agent requested an invalid harness tool: ${String(value.name)}.`)
  }

  if (
    value.type === 'progress' &&
    (value.state === 'continue' || value.state === 'question' || value.state === 'complete') &&
    typeof value.message === 'string'
  ) {
    const tasks = parseTasks(value.tasks)

    if (value.state === 'question' && typeof value.question !== 'string') {
      throw new Error('The agent must include a question when pausing for your response.')
    }

    return {
      type: 'progress',
      state: value.state,
      message: value.message,
      tasks,
      ...(typeof value.question === 'string' ? { question: value.question } : {}),
    }
  }

  throw new Error('The agent response must be a supported tool or progress action.')
}

const artifactTitleOf = (note: HarnessNote) => {
  const heading = note.text.match(/^#\s+(.+)$/m)

  return heading?.[1].trim() || note.title || 'Artifact'
}

const toArtifact = (note: HarnessNote, sessionId: string): HarnessArtifact | null => {
  // The tags are the source of truth: older notes may predate the sessionId field,
  // and a note can still be an artifact of this session without it.
  if (!note.tags.includes(ARTIFACTS_TAG) || !note.tags.includes(sessionTagFor(sessionId))) {
    return null
  }

  return {
    path: note.id,
    title: artifactTitleOf(note),
    content: note.text,
  }
}

export const isHarnessArtifactNote = (note: HarnessNote, sessionId: string) =>
  toArtifact(note, sessionId) !== null

const ARTIFACT_SLUG = (title: string) =>
  title
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'artifact'

export const artifactPathFor = (sessionId: string, title: string, attempt = 1) => {
  const suffix = attempt === 1 ? '' : `-${attempt}`

  return `artifacts/${sessionId}/${ARTIFACT_SLUG(title)}${suffix}.md`
}

const allocateArtifactPath = async (storage: HarnessStorage, sessionId: string, title: string) => {
  const notes = await storage.listNotes()

  for (let attempt = 1; attempt <= 1000; attempt += 1) {
    const path = artifactPathFor(sessionId, title, attempt)
    const taken = notes.some((note) => (note.id === path ? true : false))

    if (!taken) {
      return path
    }
  }

  throw new Error(`Could not allocate a unique artifact path for "${title}".`)
}

export const createHarnessArtifact = async (
  storage: HarnessStorage,
  sessionId: string,
  title: string,
  content: string
): Promise<HarnessArtifact> => {
  const trimmedTitle = title.trim()

  if (!trimmedTitle) {
    throw new Error('An artifact title is required.')
  }

  const path = await allocateArtifactPath(storage, sessionId, trimmedTitle)
  const body = content.trim()
  const markdown = /^#\s/m.test(body) ? body : `# ${trimmedTitle}\n\n${body}`

  const note = await storage.createNote({
    title: trimmedTitle,
    text: markdown,
    tags: [ARTIFACTS_TAG, sessionTagFor(sessionId)],
    date: storage.currentDate(),
    sessionId,
  })
  await storage.onNotesChanged?.()

  const artifact = toArtifact(note, sessionId)

  if (!artifact) {
    throw new Error(`The new artifact "${path}" could not be tagged for its chat session.`)
  }

  return artifact
}

export const patchHarnessArtifact = async (
  storage: HarnessStorage,
  sessionId: string,
  path: string,
  findText: string,
  replaceText: string
): Promise<HarnessArtifact> => {
  const notes = await storage.listNotes()
  const matched = notes.filter((note) => note.id === path || note.id.startsWith(path))
  const note = matched.find((candidate) => toArtifact(candidate, sessionId) !== null)

  if (!note) {
    throw new Error('The artifact is missing its current-session tag or is no longer available.')
  }

  if (!findText) {
    throw new Error('A non-empty text match is required to patch an artifact.')
  }

  if (note.text === undefined) {
    throw new Error('The artifact has no text to patch.')
  }

  const firstMatch = note.text.indexOf(findText)

  if (firstMatch < 0 || note.text.indexOf(findText, firstMatch + findText.length) >= 0) {
    throw new Error('The artifact patch must match exactly one existing text range.')
  }

  const updatedText =
    note.text.slice(0, firstMatch) + replaceText + note.text.slice(firstMatch + findText.length)

  const updatedNote = await storage.updateNote(note.id, { text: updatedText })
  await storage.onNotesChanged?.()

  const artifact = toArtifact(updatedNote, sessionId)

  if (!artifact) {
    throw new Error(`The artifact "${path}" could not be read after patching.`)
  }

  return artifact
}

export const listHarnessArtifacts = async (
  storage: HarnessStorage,
  sessionId: string
): Promise<HarnessArtifact[]> => {
  const notes = await storage.listNotes()

  return notes
    .map((note) => toArtifact(note, sessionId))
    .filter((artifact): artifact is HarnessArtifact => artifact !== null)
    .sort((left, right) => left.title.localeCompare(right.title))
}

export const createHarnessCheckpoint = async (
  storage: HarnessStorage,
  sessionId: string,
  label: string
): Promise<HarnessCheckpoint> => ({
  id: uuid(),
  label: label.trim() || 'Before user request',
  createdAt: new Date().toISOString(),
  artifacts: await listHarnessArtifacts(storage, sessionId),
})

export const restoreHarnessCheckpoint = async (
  storage: HarnessStorage,
  sessionId: string,
  checkpoint: HarnessCheckpoint
): Promise<void> => {
  const saved = checkpoint.artifacts.map((artifact) => ({ ...artifact }))
  const savedPaths = new Set(saved.map((artifact) => artifact.path))
  const current = await listHarnessArtifacts(storage, sessionId)
  const existingIds = new Set((await storage.listNotes()).map((note) => note.id))

  let mutated = false

  for (const artifact of current) {
    if (!savedPaths.has(artifact.path)) {
      await storage.deleteNote(artifact.path)
      mutated = true
    }
  }

  for (const artifact of saved) {
    if (existingIds.has(artifact.path)) {
      // The note still exists, so restore its text in place instead of duplicating it.
      await storage.updateNote(artifact.path, { text: artifact.content })
      mutated = true
      continue
    }

    const restored = await storage.createNote({
      title: artifact.title,
      text: artifact.content,
      tags: [ARTIFACTS_TAG, sessionTagFor(sessionId)],
      date: storage.currentDate(),
      sessionId,
    })

    if (restored.id !== artifact.path) {
      await storage.updateNote(restored.id, { text: artifact.content })
    }

    mutated = true
  }

  if (mutated) {
    await storage.onNotesChanged?.()
  }
}

const normalizeSearchText = (value: string) =>
  value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()

const noteTitleOf = (note: HarnessNote) => note.title.trim() || 'Untitled'

export const resolveNote = (notes: HarnessNote[], idOrTitle: string): HarnessNote => {
  const direct = notes.filter((note) => note.id === idOrTitle)

  if (direct.length === 1) {
    return direct[0]
  }

  const normalizedTitle = normalizeSearchText(idOrTitle)
  const titleMatches = notes.filter(
    (note) => normalizeSearchText(noteTitleOf(note)) === normalizedTitle
  )

  if (titleMatches.length === 1) {
    return titleMatches[0]
  }

  if (titleMatches.length > 1) {
    const options = titleMatches.map((note) => `${noteTitleOf(note)} (${note.id})`).join('; ')

    throw new Error(`More than one note is titled "${idOrTitle}". Use a note id: ${options}`)
  }

  throw new Error(
    `No note matched "${idOrTitle}". Search by title or content with search_notes first.`
  )
}

const searchScore = (query: string, title: string, text: string): number => {
  if (title === query) return 100
  if (title.includes(query)) return 80

  const terms = query.split(/\s+/).filter(Boolean)
  const titleTerms = title.split(/\s+/)
  const contentTerms = text.split(/\s+/)
  const titleMatches = terms.filter((term) =>
    titleTerms.some((titleTerm) => titleTerm.includes(term) || term.includes(titleTerm))
  ).length

  if (titleMatches === terms.length) return 70
  if (titleMatches > 0) return 50 + Math.round((titleMatches / terms.length) * 10)
  if (text.includes(query)) return 40

  const contentMatches = terms.filter((term) => contentTerms.includes(term)).length

  return contentMatches ? 20 + Math.round((contentMatches / terms.length) * 10) : 0
}

export const searchNotes = (notes: HarnessNote[], query: string) => {
  const normalizedQuery = normalizeSearchText(query)

  if (!normalizedQuery) {
    throw new Error('Enter a title or text to search notes.')
  }

  return notes
    .map((note) => {
      const score = searchScore(
        normalizedQuery,
        normalizeSearchText(noteTitleOf(note)),
        normalizeSearchText(note.text)
      )

      if (!score) {
        return null
      }

      const matchIndex = normalizeSearchText(note.text).indexOf(normalizedQuery)
      const snippet =
        matchIndex >= 0
          ? note.text.slice(Math.max(0, matchIndex - 48), matchIndex + normalizedQuery.length + 96)
          : note.text.slice(0, 144)

      return {
        id: note.id,
        title: noteTitleOf(note),
        tags: note.tags,
        date: note.date,
        snippet: snippet.trim(),
        score,
      }
    })
    .filter((match): match is NonNullable<typeof match> => match !== null)
    .sort(
      (left, right) =>
        right.score - left.score ||
        left.title.localeCompare(right.title) ||
        left.id.localeCompare(right.id)
    )
}

/** Matches returned in one search response. */
const SEARCH_RESULT_LIMIT = 10

/**
 * Search results with an explicit total and a truncation flag, so the model can tell
 * "these are all the matches" from "there are more". Without that signal it reliably
 * re-issues the same query in slightly different words.
 */
export const searchNotesResult = (notes: HarnessNote[], query: string) => {
  const matches = searchNotes(notes, query)

  return {
    query,
    totalMatches: matches.length,
    returned: Math.min(matches.length, SEARCH_RESULT_LIMIT),
    truncated: matches.length > SEARCH_RESULT_LIMIT,
    matches: matches.slice(0, SEARCH_RESULT_LIMIT),
  }
}

export const executeHarnessTool = async (
  storage: HarnessStorage,
  sessionId: string,
  action: Extract<HarnessAgentAction, { type: 'tool' }>
): Promise<string> => {
  if (action.name === 'list_context') {
    const [notes, sessions, artifacts] = await Promise.all([
      storage.listNotes(),
      storage.listSessions(),
      listHarnessArtifacts(storage, sessionId),
    ])
    const collectionCounts = new Map<string, number>()
    const noteIndex = notes.map((note) => {
      note.tags.forEach((tag) => collectionCounts.set(tag, (collectionCounts.get(tag) || 0) + 1))

      return {
        id: note.id,
        title: noteTitleOf(note),
        tags: note.tags,
        date: note.date,
        sessionId: note.sessionId,
        preview: note.text.slice(0, 140),
      }
    })

    return JSON.stringify(
      {
        collections: [...collectionCounts.entries()].map(([name, count]) => ({ name, count })),
        notes: noteIndex,
        sessions,
        artifacts: artifacts.map(({ path, title }) => ({ path, title })),
      },
      null,
      2
    )
  }

  if (action.name === 'list_ai_instructions') {
    const notes = await storage.listNotes()
    const instructions = notes.flatMap((note) => {
      if (!note.tags.some(isAIInstructionsTag)) {
        return []
      }

      return [
        {
          id: note.id,
          title: noteTitleOf(note),
          tags: note.tags,
          instruction: note.text,
        },
      ]
    })

    return JSON.stringify(instructions, null, 2)
  }

  if (action.name === 'read_ai_instruction') {
    const notes = await storage.listNotes()
    const instructions = notes.filter((note) => note.tags.some(isAIInstructionsTag))
    const reference = action.idOrTitle.trim().replace(/^\//, '')
    const direct = instructions.find((instruction) => instruction.id === reference)

    let target = direct

    if (!target) {
      try {
        const resolved = resolveNote(instructions, reference)
        target = instructions.find((instruction) => instruction.id === resolved.id)
      } catch {
        // Fall back to matching on the title of an instruction below.
      }
    }

    if (!target) {
      const normalized = normalizeSearchText(reference)
      const matches = instructions.filter(
        (instruction) => normalizeSearchText(noteTitleOf(instruction)) === normalized
      )

      target = matches.length === 1 ? matches[0] : undefined
    }

    if (!target) {
      if (!instructions.length) {
        throw new Error('There are no AI Instructions notes yet, so there is nothing to read.')
      }

      throw new Error(
        `No AI Instruction matched "${action.idOrTitle}". Call list_ai_instructions to see the available instructions.`
      )
    }

    return JSON.stringify(
      {
        id: target.id,
        title: noteTitleOf(target),
        instruction: target.text,
      },
      null,
      2
    )
  }

  if (action.name === 'list_skills') {
    const skills = collectAISkills(await storage.listNotes())

    return JSON.stringify(
      skills.map(({ slug, title, description }) => ({ slug, title, description })),
      null,
      2
    )
  }

  if (action.name === 'read_skill') {
    const skills = collectAISkills(await storage.listNotes())
    const skill = findAISkillBySlug(skills, action.slug)

    if (!skill) {
      throw new Error(
        `No AI Skill matched "/${action.slug.replace(
          /^\//,
          ''
        )}". Call list_skills to see the available skills.`
      )
    }

    return JSON.stringify(
      {
        slug: skill.slug,
        title: skill.title,
        description: skill.description,
        instructions: skill.instruction,
      },
      null,
      2
    )
  }

  if (action.name === 'create_skill') {
    const title = action.skillName.trim()
    const body = action.content.trim()

    if (!title || !body) {
      throw new Error('A skill name and Markdown content are required.')
    }

    const skills = collectAISkills(await storage.listNotes())
    const slug = createSkillSlug(title)

    if (findAISkillBySlug(skills, slug)) {
      throw new Error(`A skill named "/${slug}" already exists. Patch it instead of recreating it.`)
    }

    const note = await storage.createNote({
      title,
      text: body,
      tags: [AI_SKILLS_TAG],
      date: storage.currentDate(),
      sessionId,
      skillSlug: slug,
      description: action.description.trim(),
    })

    await storage.onNotesChanged?.()

    return JSON.stringify({ id: note.id, slug, title })
  }

  if (action.name === 'patch_skill') {
    if (!action.findText) {
      throw new Error('A non-empty text match is required to patch a skill.')
    }

    const skills = collectAISkills(await storage.listNotes())
    const skill = findAISkillBySlug(skills, action.slug)

    if (!skill) {
      throw new Error(`No AI Skill matched "${action.slug}". Call list_skills first.`)
    }

    const firstMatch = skill.instruction.indexOf(action.findText)

    if (
      firstMatch < 0 ||
      skill.instruction.indexOf(action.findText, firstMatch + action.findText.length) >= 0
    ) {
      throw new Error('The skill patch must match exactly one existing text range.')
    }

    const updatedText =
      skill.instruction.slice(0, firstMatch) +
      action.replaceText +
      skill.instruction.slice(firstMatch + action.findText.length)

    const updated = await storage.updateNote(skill.id, { text: updatedText })
    await storage.onNotesChanged?.()

    return JSON.stringify({ id: updated.id, slug: skill.slug, title: skill.title, updated: true })
  }

  if (action.name === 'search_notes') {
    return JSON.stringify(searchNotesResult(await storage.listNotes(), action.query), null, 2)
  }

  if (action.name === 'read_note') {
    const note = resolveNote(await storage.listNotes(), action.idOrTitle)

    return JSON.stringify(
      {
        id: note.id,
        title: noteTitleOf(note),
        text: note.text,
        tags: note.tags,
        date: note.date,
      },
      null,
      2
    )
  }

  if (action.name === 'edit_note') {
    const note = resolveNote(await storage.listNotes(), action.idOrTitle)

    if (note.tags.includes(ARTIFACTS_TAG) && note.tags.some(isHarnessSessionTag)) {
      throw new Error(
        `"${noteTitleOf(note)}" is a session artifact. Call patch_artifact with ` +
          `{"path":"${note.id}","findText":"...","replaceText":"..."} to change it.`
      )
    }

    if (noteTitleOf(note) !== action.expectedTitle || note.text !== action.expectedContent) {
      throw new Error('The note changed since it was read. Read it again before editing.')
    }

    const title = action.title.trim()

    if (!title || !action.content.trim()) {
      throw new Error('A non-empty note title and content are required.')
    }

    const updated = await storage.updateNote(note.id, { title, text: action.content })
    await storage.onNotesChanged?.()

    return JSON.stringify({ id: updated.id, title, updated: true })
  }

  if (action.name === 'create_artifact') {
    const artifact = await createHarnessArtifact(storage, sessionId, action.title, action.content)

    return JSON.stringify({ path: artifact.path, title: artifact.title })
  }

  const notes = await storage.listNotes()
  const artifacts = notes
    .map((note) => toArtifact(note, sessionId))
    .filter((artifact): artifact is HarnessArtifact => artifact !== null)
  const target =
    artifacts.find((artifact) => artifact.path === action.path) ||
    (() => {
      try {
        const resolved = resolveNote(notes, action.path)

        return artifacts.find((artifact) => artifact.path === resolved.id) || null
      } catch {
        return null
      }
    })()

  if (!target) {
    throw new Error(
      `No artifact matched "${action.path}". Call list_context to see the artifact paths of this session.`
    )
  }

  const artifact = await patchHarnessArtifact(
    storage,
    sessionId,
    target.path,
    action.findText,
    action.replaceText
  )

  return JSON.stringify({ path: artifact.path, title: artifact.title, updated: true })
}

export const HARNESS_SYSTEM_PROMPT = `You are the only agent for this chat session. Use a task-and-step loop to complete the user's goal. Plan concrete tasks and steps, update their statuses as you work, use the provided tools when you need workspace context, and report completion only when the goal is done. If a necessary decision or missing detail requires the user, ask one clear question and stop; wait for the user's next message before continuing.

Return exactly one JSON object per response and no surrounding prose. Never combine actions: one reply is either one tool call or one progress action, never both and never several.

If you want to both act and speak, act first. Run the tool on this turn, then explain on the next one. A progress action and a tool call must never appear in the same reply.

Tool actions:
{"type":"tool","name":"list_context"}
{"type":"tool","name":"list_ai_instructions"}
{"type":"tool","name":"read_ai_instruction","idOrTitle":"instruction id from the list, or its exact title"}
{"type":"tool","name":"list_skills"}
{"type":"tool","name":"read_skill","slug":"skill-name"}
{"type":"tool","name":"create_skill","skillName":"Skill title","description":"When to use it","content":"Markdown instructions"}
{"type":"tool","name":"patch_skill","slug":"skill-name","findText":"exact text that occurs once","replaceText":"replacement text"}
{"type":"tool","name":"search_notes","query":"words from the note title or contents"}
{"type":"tool","name":"read_note","idOrTitle":"note id or exact title"}
{"type":"tool","name":"edit_note","idOrTitle":"note id or exact title","expectedTitle":"exact current title","expectedContent":"exact current text","title":"updated note title","content":"updated note text"}
{"type":"tool","name":"create_artifact","title":"Artifact title","content":"Markdown body"}
{"type":"tool","name":"patch_artifact","path":"artifact note id from list_context, or its exact title","findText":"exact text that occurs once","replaceText":"replacement text"}

Progress actions:
{"type":"progress","state":"continue|question|complete","message":"User-facing progress or final response","question":"Question for the user when state is question","tasks":[{"title":"Task","status":"pending|in_progress|done","steps":[{"title":"Step","status":"pending|in_progress|done"}]}]}

Keep tasks and steps concise, preserve their status as work advances, and include the full current task list in each progress action. When a user refers to a note by title or topic, use search_notes first; search is case- and accent-insensitive and covers titles and note contents. Use a matching note id from search results for read_note or edit_note. If multiple notes match, compare their titles; ask one concise question only when you cannot determine which note they mean. Use edit_note only when the user explicitly asks to edit a note, read it first, and pass its exact current title and content as the expected values. Use create_artifact for new notes that belong to this chat session, and patch_artifact to change them; if edit_note rejects a note as an artifact, retry with patch_artifact using the note id it returns. Your context lists the available AI Instructions by title and id. Read the ones that matter for the current task with read_ai_instruction, and follow them. Always check that list before starting, and read any instruction whose title suggests it applies.

AI Skills are reusable procedures the user has written. list_skills shows them, and read_skill returns the full instructions for one. When the user references a skill as /skill-name, read that skill and carry out its tasks exactly as it instructs, using your other tools. Only create or patch a skill when the user clearly asks you to save or update one, and get their approval on the draft first. Never request or reveal API keys, credentials, or internal app configuration.`

/**
 * How much tool output is replayed to the model on each iteration.
 *
 * The full history is still recorded in the transcript; only the replayed tail is
 * trimmed. Without a cap the prompt grows with every tool call, so a long run sends
 * the same notes over and over and eventually crowds out the actual task.
 */
const MAX_REPLAYED_HISTORY_CHARS = 12000

/** Keeps the tail of the activity log, newest first, within the replay budget. */
export const trimHistory = (history: string, limit = MAX_REPLAYED_HISTORY_CHARS) => {
  if (history.length <= limit) {
    return history
  }

  const entries = history.split('\n\n')
  const kept: string[] = []
  let size = 0

  // walk backwards so the most recent activity is always preserved
  for (let index = entries.length - 1; index >= 0; index -= 1) {
    const entry = entries[index]

    if (size + entry.length > limit && kept.length > 0) {
      break
    }

    kept.unshift(entry)
    size += entry.length + 2
  }

  return `(earlier activity omitted)\n\n${kept.join('\n\n')}`
}

export const harnessAgentInstruction = (iteration: number) =>
  [
    `Harness iteration: ${iteration}. Continue the task.`,
    'Reply with EXACTLY ONE JSON object.',
    'If you need both a tool and to say something to the user, run the tool now: the message can wait for a later turn.',
  ].join(' ')

const isHarnessStatus = (value: unknown): value is HarnessStatus =>
  value === 'idle' ||
  value === 'running' ||
  value === 'waiting' ||
  value === 'paused' ||
  value === 'completed' ||
  value === 'error'

const normalizeTasks = (value: unknown): HarnessTask[] => {
  if (!Array.isArray(value)) {
    return []
  }

  return value
    .map((task, taskIndex): HarnessTask | null => {
      if (!isRecord(task) || typeof task.title !== 'string') {
        return null
      }

      const status = isTaskStatus(task.status) ? task.status : 'pending'
      const steps = Array.isArray(task.steps)
        ? task.steps
            .map((step, stepIndex) => {
              if (!isRecord(step) || typeof step.title !== 'string') {
                return null
              }

              return {
                id: `${taskIndex + 1}-${stepIndex + 1}`,
                title: step.title,
                status: isTaskStatus(step.status) ? step.status : ('pending' as const),
              }
            })
            .filter((step): step is NonNullable<typeof step> => step !== null)
        : []

      return { id: `${taskIndex + 1}`, title: task.title, status, steps }
    })
    .filter((task): task is HarnessTask => task !== null)
}

export const normalizeHarnessState = (value: unknown): HarnessSessionState => {
  if (!isRecord(value)) {
    return createDefaultHarnessState()
  }

  const checkpoints: HarnessCheckpoint[] = Array.isArray(value.checkpoints)
    ? value.checkpoints
        .map((checkpoint): HarnessCheckpoint | null => {
          if (!isRecord(checkpoint) || typeof checkpoint.id !== 'string') {
            return null
          }

          const artifacts: HarnessArtifact[] = Array.isArray(checkpoint.artifacts)
            ? checkpoint.artifacts
                .map((artifact): HarnessArtifact | null => {
                  if (
                    !isRecord(artifact) ||
                    typeof artifact.path !== 'string' ||
                    typeof artifact.content !== 'string'
                  ) {
                    return null
                  }

                  return {
                    path: artifact.path,
                    title: typeof artifact.title === 'string' ? artifact.title : 'Artifact',
                    content: artifact.content,
                  }
                })
                .filter((artifact): artifact is HarnessArtifact => artifact !== null)
            : []

          return {
            id: checkpoint.id,
            label: typeof checkpoint.label === 'string' ? checkpoint.label : 'Checkpoint',
            createdAt:
              typeof checkpoint.createdAt === 'string'
                ? checkpoint.createdAt
                : new Date().toISOString(),
            artifacts,
          }
        })
        .filter((checkpoint): checkpoint is HarnessCheckpoint => checkpoint !== null)
    : []

  return {
    enabled: typeof value.enabled === 'boolean' ? value.enabled : true,
    status: isHarnessStatus(value.status) ? value.status : 'idle',
    goal: typeof value.goal === 'string' ? value.goal : '',
    tasks: normalizeTasks(value.tasks),
    ...(typeof value.question === 'string' ? { question: value.question } : {}),
    selectedArtifactPaths: Array.isArray(value.selectedArtifactPaths)
      ? value.selectedArtifactPaths.filter((path): path is string => typeof path === 'string')
      : [],
    checkpoints,
  }
}

/** Reads the harness artifacts of a raw Firestore note document. */
export const toHarnessNote = (entry: {
  id: string
  content: string
  date: string
  emoji?: string
}): HarnessNote => {
  const content = parseNoteContent(entry.content, isJsonString)

  return {
    id: entry.id,
    title: content.title,
    text: content.text,
    tags: getTags(entry.content),
    date: entry.date,
    ...(entry.emoji ? { emoji: entry.emoji } : {}),
    ...(isJsonString(entry.content) && typeof JSON.parse(entry.content).sessionId === 'string'
      ? { sessionId: JSON.parse(entry.content).sessionId }
      : {}),
  }
}
