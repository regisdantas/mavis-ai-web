import { AISkill } from './cardUtils'
import { getSkillToken, insertSkillReference, matchSkills } from './skillAutocomplete'

const skill = (slug: string, title: string): AISkill => ({
  id: slug,
  slug,
  title,
  description: '',
  instruction: '',
})

describe('getSkillToken', () => {
  it('detects a slash reference at the start of the input', () => {
    expect(getSkillToken('/rev', 4)).toEqual({ start: 0, end: 4, query: 'rev' })
  })

  it('detects a slash reference after a space', () => {
    expect(getSkillToken('please /rev', 11)).toEqual({ start: 7, end: 11, query: 'rev' })
  })

  it('does not treat a mid-word slash as a skill', () => {
    expect(getSkillToken('12/03', 5)).toBeNull()
    expect(getSkillToken('and/or', 6)).toBeNull()
  })

  it('returns no token once the reference is complete', () => {
    expect(getSkillToken('/review the notes', 17)).toBeNull()
  })
})

describe('matchSkills', () => {
  const skills = [skill('review', 'Code review'), skill('summarize', 'Summarize notes')]

  it('matches on the slug prefix', () => {
    expect(matchSkills(skills, 'rev').map((item) => item.slug)).toEqual(['review'])
  })

  it('matches on the title, ignoring case', () => {
    expect(matchSkills(skills, 'SUM').map((item) => item.slug)).toEqual(['summarize'])
  })

  it('returns every skill for an empty query', () => {
    expect(matchSkills(skills, '')).toHaveLength(2)
  })
})

describe('insertSkillReference', () => {
  it('replaces the typed token with the slug and reports the caret', () => {
    const token = { start: 7, end: 11, query: 'rev' }
    const result = insertSkillReference(
      'please /rev the code',
      token,
      skill('review', 'Code review')
    )

    expect(result.value).toBe('please /review  the code')
    expect(result.value.slice(0, result.cursor)).toBe('please /review ')
  })
})
