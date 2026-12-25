export interface NoteContent {
  title: string
  type: string
  tags: string[]
  text: string
  color: string
  pinned: boolean
  collapsed: boolean
}

export const defaultContent: NoteContent = {
  title: '',
  type: 'record',
  tags: [],
  text: '',
  color: '#fff',
  pinned: false,
  collapsed: false,
}

export const noteColors = [
  '#F8F9FA',
  '#CED4DA',
  '#FFF4B5',
  '#FFDCC8',
  '#FFCDD2',
  '#FADCE6',
  '#DCCCFB',
  '#BBDEFB',
  '#C8E6C9',
  '#B2DFDB',
  '#F3E5C8',
  '#D7CCC8',
]

export const darkNoteColorMap: Readonly<Record<string, string>> = {
  '#fff': '#242338',
  '#ffffff': '#242338',
  '#f8f9fa': '#2b2d3b',
  '#ced4da': '#343b4b',
  '#fff4b5': '#4a3e1a',
  '#ffdcc8': '#4b3027',
  '#ffcdd2': '#4b2831',
  '#fadce6': '#472b38',
  '#dcccfb': '#362c4c',
  '#bbdefb': '#243849',
  '#c8e6c9': '#273c2c',
  '#b2dfdb': '#243c3b',
  '#f3e5c8': '#463b2b',
  '#d7ccc8': '#3c302d',
}

const darkenUnmappedHexColor = (color: string) => {
  const match = /^#([a-f\d]{3}|[a-f\d]{6})$/i.exec(color)

  if (!match) {
    return '#292739'
  }

  const hex = match[1]
  const channels =
    hex.length === 3
      ? Array.from(hex, (channel) => parseInt(`${channel}${channel}`, 16))
      : (hex.match(/.{2}/g) || []).map((channel) => parseInt(channel, 16))

  return `#${channels
    .map((channel) =>
      Math.round(channel * 0.3)
        .toString(16)
        .padStart(2, '0')
    )
    .join('')}`
}

export const getNoteDisplayColor = (color: string, darkMode: boolean) => {
  if (!darkMode) {
    return color
  }

  const normalizedColor = color.trim().toLowerCase()

  return darkNoteColorMap[normalizedColor] || darkenUnmappedHexColor(normalizedColor)
}

export const parseNoteContent = (
  content: string,
  isJsonString: (value: string) => boolean
): NoteContent => {
  const parsed = isJsonString(content)
    ? JSON.parse(content)
    : {
        ...defaultContent,
        text: content,
      }

  if (parsed && typeof parsed === 'object') {
    delete parsed.locked
  }

  return {
    ...defaultContent,
    ...parsed,
    tags: Array.from(new Set([...(parsed.tags || [])])),
  }
}

export const getArchiveTags = (tags: string[]) =>
  tags.includes('archive')
    ? tags.filter((tag) => tag !== 'archive')
    : [...tags.filter((tag) => tag !== 'trash'), 'archive']

export const getTrashTags = (tags: string[]) =>
  Array.from(new Set([...tags.filter((tag) => tag !== 'archive'), 'trash']))

export const partitionNoteDeletionTargets = (noteIds: string[], trashedEntryIds: string[]) => {
  const trashedIds = new Set(trashedEntryIds)
  const idsToDeletePermanently = noteIds.filter((id) => trashedIds.has(id))

  return {
    idsToDeletePermanently,
    idsToMoveToTrash: noteIds.filter((id) => !trashedIds.has(id)),
  }
}

export const AI_INSTRUCTIONS_TAG = 'ai-instructions'
/** The tag these notes used before the rename; kept so old notes stay recognized. */
export const LEGACY_AI_INSTRUCTION_TAG = 'prompts'
export const AI_SKILLS_TAG = 'ai-skills'
export const ARTIFACTS_TAG = 'artifacts'

export const isAIInstructionsTag = (tag: unknown): boolean =>
  tag === AI_INSTRUCTIONS_TAG || tag === LEGACY_AI_INSTRUCTION_TAG

export const isAISkillsTag = (tag: unknown): boolean => tag === AI_SKILLS_TAG

export interface AISkill {
  id: string
  slug: string
  title: string
  description: string
  instruction: string
}

/** Turns a free-form skill name into a `/slash-name`. */
export const createSkillSlug = (name: string) =>
  name
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'skill'

export const findAISkillBySlug = (skills: AISkill[], slug: string): AISkill | null => {
  const normalized = slug.trim().replace(/^\//, '').toLowerCase()

  return (
    skills.find((skill) => skill.slug === normalized) ||
    skills.find((skill) => skill.slug.toLowerCase() === normalized) ||
    skills.find(
      (skill) =>
        createSkillSlug(skill.title) === normalized || skill.title.toLowerCase() === normalized
    ) ||
    null
  )
}

export const HARNESS_SESSION_TAG_PREFIX = 'AI-'

/**
 * Tag that ties a note to the chat session that produced it. It is an internal
 * system tag: it is shown on the note itself but never offered as a collection
 * or in the tag picker.
 */
export const sessionTagFor = (sessionId: string) => `${HARNESS_SESSION_TAG_PREFIX}${sessionId}`

export const isHarnessSessionTag = (tag: unknown): boolean =>
  typeof tag === 'string' && tag.startsWith(HARNESS_SESSION_TAG_PREFIX)

/** Reads the AI Instructions notes out of raw entries, newest first. */
/** Reads the parsed shape from either a raw entry or an already-parsed note. */
interface NoteShape {
  title?: string
  text?: string
  tags?: string[]
  skillSlug?: string
  description?: string
}

const readNoteShape = (entry: {
  content?: string
  title?: string
  text?: string
  tags?: string[]
  skillSlug?: string
  description?: string
}): NoteShape | null => {
  if (typeof entry.content === 'string') {
    try {
      return JSON.parse(entry.content)
    } catch {
      return null
    }
  }

  return {
    title: entry.title,
    text: entry.text,
    tags: entry.tags,
    skillSlug: entry.skillSlug,
    description: entry.description,
  }
}

export const collectAIInstructions = (
  entries: {
    id: string
    content?: string
    title?: string
    text?: string
    tags?: string[]
  }[]
): { id: string; title: string; instruction: string }[] =>
  entries.flatMap((entry) => {
    const content = readNoteShape(entry)

    if (!content || !(content.tags || []).some(isAIInstructionsTag)) {
      return []
    }

    return [
      {
        id: entry.id,
        title: content.title?.trim() || 'Untitled AI Instruction',
        instruction: content.text || '',
      },
    ]
  })

/**
 * Reads the AI Skills notes out of raw entries. A skill's slug is stored on the
 * note when it was created, and derived from its title otherwise, so notes written
 * by hand still become usable skills.
 */
export const collectAISkills = (
  entries: {
    id: string
    content?: string
    title?: string
    text?: string
    tags?: string[]
    skillSlug?: string
    description?: string
  }[]
): AISkill[] => {
  const usedSlugs = new Set<string>()

  return entries.flatMap((entry) => {
    const content = readNoteShape(entry)

    if (!content || !(content.tags || []).some(isAISkillsTag)) {
      return []
    }

    const title = content.title?.trim() || 'Untitled skill'
    const baseSlug =
      content.skillSlug && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(content.skillSlug)
        ? content.skillSlug
        : createSkillSlug(title)

    let slug = baseSlug
    let suffix = 2

    while (usedSlugs.has(slug)) {
      slug = `${baseSlug}-${suffix}`
      suffix += 1
    }

    usedSlugs.add(slug)

    const body = content.text || ''
    const firstDescriptionLine = body
      .split(/\r?\n/)
      .map((line) => line.replace(/^#+\s*/, '').trim())
      .find(Boolean)

    return [
      {
        id: entry.id,
        slug,
        title,
        description: content.description?.trim() || (firstDescriptionLine || '').slice(0, 180),
        instruction: body,
      },
    ]
  })
}

export const formatTag = (tag: string) => {
  if (isAIInstructionsTag(tag)) {
    return 'AI Instructions'
  }

  if (isAISkillsTag(tag)) {
    return 'AI Skills'
  }

  return tag.replace(/\b\w/g, (c) => c.toUpperCase())
}

export interface TemplateOption {
  title: string
  text: string
  color?: string
  tags?: string[]
  emoji?: string
}
