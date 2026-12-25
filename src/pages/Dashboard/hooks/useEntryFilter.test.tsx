import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { useEntryFilter } from './useEntryFilter'
import { IEntry } from './useEntries'

const createEntry = (id: string, title: string, text: string): IEntry => ({
  uid: 'user-1',
  id,
  content: JSON.stringify({ title, text, tags: [] }),
  date: '2026-11-26',
  createdAt: '2026-11-26T00:00:00.000Z',
})

const SearchFilterHarness: React.FC<{ entries: IEntry[] }> = ({ entries }) => {
  const {
    searchContent,
    setSearchContent,
    fuzzySearchEnabled,
    setFuzzySearchEnabled,
    visibleEntries,
  } = useEntryFilter(entries)

  return (
    <>
      <input
        aria-label="Search notes"
        value={searchContent}
        onChange={(event) => setSearchContent(event.target.value)}
      />
      <button onClick={() => setFuzzySearchEnabled((enabled) => !enabled)}>
        {fuzzySearchEnabled ? 'Disable fuzzy search' : 'Enable fuzzy search'}
      </button>
      <div data-testid="visible-notes">{visibleEntries.map((entry) => entry.id).join(',')}</div>
    </>
  )
}

describe('useEntryFilter search', () => {
  const entries = [
    createEntry('note-1', 'Daily notes', 'Hello from the journal'),
    createEntry('note-2', 'Project plan', 'Review the launch'),
  ]

  it('finds matching note text regardless of case', () => {
    render(<SearchFilterHarness entries={entries} />)

    fireEvent.change(screen.getByRole('textbox', { name: 'Search notes' }), {
      target: { value: 'hELLo' },
    })

    expect(screen.getByTestId('visible-notes').textContent).toBe('note-1')
  })

  it('only enables typo-tolerant matching after fuzzy search is toggled on', () => {
    render(<SearchFilterHarness entries={entries} />)
    const searchInput = screen.getByRole('textbox', { name: 'Search notes' })

    fireEvent.change(searchInput, { target: { value: 'helo' } })
    expect(screen.getByTestId('visible-notes').textContent).toBe('')

    fireEvent.click(screen.getByRole('button', { name: 'Enable fuzzy search' }))
    expect(screen.getByTestId('visible-notes').textContent).toBe('note-1')
  })
})

describe('useEntryFilter AI instructions', () => {
  const InstructionsHarness: React.FC<{ entries: IEntry[] }> = ({ entries }) => {
    const { systemTags, availableTags, pickerTags } = useEntryFilter(entries)

    return (
      <>
        <div data-testid="system-tags">{systemTags.map((tag) => tag.name).join(',')}</div>
        <div data-testid="available-tags">{availableTags.join(',')}</div>
        <div data-testid="picker-tags">{pickerTags.join(',')}</div>
      </>
    )
  }

  const entries = [
    {
      ...createEntry('note-1', 'Instruction', 'rule'),
      content: JSON.stringify({
        title: 'Instruction',
        text: 'rule',
        tags: ['ai-instructions', 'ideas'],
      }),
    },
    {
      ...createEntry('note-2', 'Legacy', 'old rule'),
      content: JSON.stringify({ title: 'Legacy', text: 'old rule', tags: ['prompts'] }),
    },
  ]

  it('exposes the collection as ai-instructions, not prompts', () => {
    render(<InstructionsHarness entries={entries} />)

    const systemTags = screen.getByTestId('system-tags').textContent || ''
    expect(systemTags).toContain('ai-instructions')
    expect(systemTags).not.toContain('prompts')
  })

  it('keeps instructions out of the custom tag lists', () => {
    render(<InstructionsHarness entries={entries} />)

    expect(screen.getByTestId('available-tags').textContent).toBe('ideas')
  })

  it('still offers the new tag in the picker, without the legacy one', () => {
    render(<InstructionsHarness entries={entries} />)

    const pickerTags = screen.getByTestId('picker-tags').textContent || ''
    expect(pickerTags).toContain('ai-instructions')
    expect(pickerTags).not.toContain('prompts')
  })
})

describe('useEntryFilter session tags', () => {
  const SessionTagHarness: React.FC<{ entries: IEntry[] }> = ({ entries }) => {
    const { availableTags, pickerTags } = useEntryFilter(entries)

    return (
      <>
        <div data-testid="available-tags">{availableTags.join(',')}</div>
        <div data-testid="picker-tags">{pickerTags.join(',')}</div>
      </>
    )
  }

  const entries = [
    {
      ...createEntry('note-1', 'Artifact', 'body'),
      content: JSON.stringify({
        title: 'Artifact',
        text: 'body',
        tags: ['artifacts', 'AI-2f1c9b7a', 'ideas'],
      }),
    },
  ]

  it('keeps internal session tags out of the explorer collection list', () => {
    render(<SessionTagHarness entries={entries} />)

    expect(screen.getByTestId('available-tags').textContent).toBe('ideas')
  })

  it('keeps internal session tags out of the tag picker', () => {
    render(<SessionTagHarness entries={entries} />)

    const pickerTags = screen.getByTestId('picker-tags').textContent || ''

    expect(pickerTags).toContain('ideas')
    expect(pickerTags).not.toContain('AI-')
  })
})
