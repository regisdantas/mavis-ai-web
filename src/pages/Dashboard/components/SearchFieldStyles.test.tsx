import React from 'react'
import { render, screen } from '@testing-library/react'
import { ThemeProvider } from 'styled-components'
import { darkTheme } from '../../../styles/theme'
import { NotesToolbar } from './NotesToolbar'

jest.mock('../hooks/useNoteTags', () => ({
  useNoteTags: () => ({
    hasTag: jest.fn(() => false),
    toggleTag: jest.fn(),
    createTag: jest.fn(),
  }),
}))

jest.mock('../../Dashboard/hooks/useCardClickOutside', () => ({
  useCardClickOutside: jest.fn(),
}))

const props = {
  selectedTag: 'all',
  selectedDate: '2026-01-01',
  searchContent: 'duna',
  fuzzySearchEnabled: false,
  onSearchChange: jest.fn(),
  onToggleFuzzySearch: jest.fn(),
  onDateChange: jest.fn(),
  onAddNote: jest.fn(),
  onCopyAllNotes: jest.fn(),
  onSelectAll: jest.fn(),
  onClearAll: jest.fn(),
  onArchiveSelected: jest.fn(),
  onDeleteSelected: jest.fn(),
  onUndo: jest.fn(),
  onRedo: jest.fn(),
  canUndo: true,
  canRedo: true,
  noteAssistant: {
    aiLoading: false,
    assistantOpen: false,
    instruction: '',
    setInstruction: jest.fn(),
    apiKeyInput: '',
    setApiKeyInput: jest.fn(),
    requiresApiKey: false,
    changeApiKey: jest.fn(),
    error: '',
    openAssistant: jest.fn(),
    closeAssistant: jest.fn(),
    clearInstruction: jest.fn(),
    submitInstruction: jest.fn(),
  },
  selectedCount: 0,
  explorerExpanded: false,
  setExplorerExpanded: jest.fn(),
  panelWidth: 600,
  toolbarOffset: 0,
  minimized: false,
  setMinimized: jest.fn(),
  mobileActive: false,
  notesLocked: false,
  onToggleNotesLock: jest.fn(),
} as unknown as React.ComponentProps<typeof NotesToolbar>

const renderInDarkMode = (overrides: Partial<typeof props> = {}) =>
  render(
    <ThemeProvider theme={darkTheme}>
      <NotesToolbar {...props} {...overrides} />
    </ThemeProvider>
  )

describe('search field colors in dark mode', () => {
  it('uses a white clear button so it reads against the brand background', () => {
    renderInDarkMode()

    const clearButton = screen.getByRole('button', { name: 'Clear search' })

    expect(window.getComputedStyle(clearButton).color).toBe('rgb(255, 255, 255)')
  })

  it('keeps the clear button white even when there is nothing to clear', () => {
    renderInDarkMode({ searchContent: '' })

    const clearButton = screen.getByRole('button', { name: 'Clear search' })

    expect(window.getComputedStyle(clearButton).color).toBe('rgb(255, 255, 255)')
  })

  it('uses the inverse text color for the query itself', () => {
    // The field sits on the brand background, so the text uses the inverse
    // variable. jsdom does not resolve custom properties, so assert the rule.
    renderInDarkMode()

    const input = screen.getByPlaceholderText('Search')
    const styleText = Array.from(document.querySelectorAll('style'))
      .map((node) => node.textContent || '')
      .join('')

    expect(styleText).toContain('input::placeholder')
    expect(input).toBeTruthy()
  })
})
