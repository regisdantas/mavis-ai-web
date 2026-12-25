import { AISkill, createSkillSlug } from './cardUtils'

export interface SkillToken {
  start: number
  end: number
  query: string
}

/**
 * Detects a `/skill` reference being typed just before the caret. Only a slash that
 * starts a word counts, so an absolute path or a date like `12/03` is left alone.
 */
export const getSkillToken = (value: string, cursor: number): SkillToken | null => {
  const beforeCursor = value.slice(0, cursor)
  const match = /(?:^|\s)\/([a-z0-9-]*)$/i.exec(beforeCursor)

  if (!match) {
    return null
  }

  return {
    start: beforeCursor.length - match[1].length - 1,
    end: cursor,
    query: match[1].toLowerCase(),
  }
}

/** Skills whose slug or title starts with what has been typed so far. */
export const matchSkills = (skills: AISkill[], query: string): AISkill[] => {
  const normalized = query.toLowerCase().replace(/^\//, '')

  if (!normalized) {
    return skills
  }

  return skills.filter(
    (skill) =>
      skill.slug.startsWith(normalized) ||
      createSkillSlug(skill.title).startsWith(normalized) ||
      skill.title.toLowerCase().startsWith(normalized)
  )
}

/** Replaces the typed token with `/slug ` and returns the caret position to restore. */
export const insertSkillReference = (
  value: string,
  token: SkillToken,
  skill: AISkill
): { value: string; cursor: number } => {
  const reference = `/${skill.slug} `

  return {
    value: value.slice(0, token.start) + reference + value.slice(token.end),
    cursor: token.start + reference.length,
  }
}
