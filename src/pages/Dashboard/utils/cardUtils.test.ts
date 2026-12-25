import {
  AI_INSTRUCTIONS_TAG,
  collectAIInstructions,
  darkNoteColorMap,
  defaultContent,
  formatTag,
  getNoteDisplayColor,
  isAIInstructionsTag,
  LEGACY_AI_INSTRUCTION_TAG,
  noteColors,
  parseNoteContent,
  partitionNoteDeletionTargets,
} from './cardUtils'

describe('parseNoteContent', () => {
  it('ignores legacy per-note lock metadata', () => {
    const parsed = parseNoteContent(
      JSON.stringify({
        title: 'Legacy note',
        text: 'Content',
        locked: true,
      }),
      () => true
    )

    expect(parsed).not.toHaveProperty('locked')
    expect(defaultContent).not.toHaveProperty('locked')
  })
})

describe('partitionNoteDeletionTargets', () => {
  it('only permanently deletes trashed notes included in the requested action', () => {
    expect(
      partitionNoteDeletionTargets(['trashed-note', 'active-note'], ['trashed-note', 'other-trash'])
    ).toEqual({
      idsToDeletePermanently: ['trashed-note'],
      idsToMoveToTrash: ['active-note'],
    })
  })
})

const getWhiteTextContrast = (color: string) => {
  const channels = color
    .slice(1)
    .match(/.{2}/g)
    ?.map((channel) => {
      const value = parseInt(channel, 16) / 255
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
    })

  if (!channels) {
    throw new Error(`Expected a six-digit hex color, received ${color}`)
  }

  const luminance = channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722
  return 1.05 / (luminance + 0.05)
}

describe('getNoteDisplayColor', () => {
  it('maps every preset note color to a dark background with readable white text', () => {
    noteColors.forEach((color) => {
      const mappedColor = getNoteDisplayColor(color, true)

      expect(darkNoteColorMap[color.toLowerCase()]).toBe(mappedColor)
      expect(getWhiteTextContrast(mappedColor)).toBeGreaterThanOrEqual(4.5)
      expect(getNoteDisplayColor(color, false)).toBe(color)
    })
  })

  it('darkens valid custom hex colors to maintain contrast with white text', () => {
    const mappedColor = getNoteDisplayColor('#A0C0E0', true)

    expect(mappedColor).not.toBe('#A0C0E0')
    expect(getWhiteTextContrast(mappedColor)).toBeGreaterThanOrEqual(4.5)
  })
})

describe('AI Instructions tag', () => {
  it('labels both the current and legacy tag as AI Instructions', () => {
    expect(formatTag(AI_INSTRUCTIONS_TAG)).toBe('AI Instructions')
    expect(formatTag(LEGACY_AI_INSTRUCTION_TAG)).toBe('AI Instructions')
  })

  it('recognizes both tags as instructions', () => {
    expect(isAIInstructionsTag(AI_INSTRUCTIONS_TAG)).toBe(true)
    expect(isAIInstructionsTag(LEGACY_AI_INSTRUCTION_TAG)).toBe(true)
    expect(isAIInstructionsTag('ideas')).toBe(false)
  })

  it('collects instructions and ignores other notes', () => {
    const entries = [
      {
        id: 'i1',
        content: JSON.stringify({
          title: 'House style',
          text: 'Be brief.',
          tags: ['ai-instructions'],
        }),
      },
      { id: 'n1', content: JSON.stringify({ title: 'Note', text: 'x', tags: ['ideas'] }) },
      { id: 'bad', content: 'not json' },
    ]

    expect(collectAIInstructions(entries)).toEqual([
      { id: 'i1', title: 'House style', instruction: 'Be brief.' },
    ])
  })
})
