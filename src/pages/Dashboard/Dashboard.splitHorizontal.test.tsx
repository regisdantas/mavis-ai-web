import React from 'react'
import { fireEvent, render, screen, within } from '@testing-library/react'
import Dashboard from './Dashboard'
import { IEntry } from './hooks/useEntries'

const noop = () => {}
const asyncNoop = async () => {}

// The docked card is the real Card component, which renders markdown through the
// ESM react-markdown build. Render the raw source text under test instead.
jest.mock('react-markdown', () => ({
  __esModule: true,
  default: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}))

jest.mock('remark-gfm', () => jest.fn())
jest.mock('remark-frontmatter', () => jest.fn())
jest.mock('remark-emoji', () => jest.fn())
jest.mock('remark-math', () => jest.fn())
jest.mock('remark-toc', () => jest.fn())
jest.mock('remark-breaks', () => jest.fn())
jest.mock('rehype-raw', () => jest.fn())
jest.mock('rehype-katex', () => jest.fn())

// Kept as a mutable array so the hoisted jest.mock factories can close over it.
const mockEntries: IEntry[] = [
  {
    uid: 'user-1',
    id: 'note-1',
    date: '2026-12-01',
    createdAt: '2026-12-01T10:00:00.000Z',
    emoji: '📝',
    content: JSON.stringify({
      title: 'Docked note',
      text: 'Body text',
      tags: [],
      color: '#fff',
      collapsed: false,
    }),
  },
]

jest.mock('../../context/AuthContext', () => ({
  UserAuth: () => ({ user: { uid: 'user-1' } }),
}))

jest.mock('./context/DashboardContext', () => ({
  useDashboard: () => ({ selectedDate: null, setSelectedDate: noop }),
}))

jest.mock('./context/ChatAiContext', () => ({
  ChatAiProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  useChatAi: () => ({
    prompt: '',
    setPrompt: noop,
    messages: [],
    isLoading: false,
    sendPrompt: asyncNoop,
    deleteMessage: noop,
    selectedModel: 'gpt-6-luna',
    setSelectedModel: noop,
    includeHistory: true,
    setIncludeHistory: noop,
    summarizeHistory: asyncNoop,
    harness: { enabled: false, status: 'idle', goal: '', tasks: [], checkpoints: [] },
    isHarnessStopping: false,
    stopHarness: noop,
    skills: [],
    artifacts: [],
    refreshArtifacts: asyncNoop,
    revertToCheckpoint: asyncNoop,
    setHarnessEnabled: asyncNoop,
    sessions: [],
    currentSessionId: null,
    createNewSession: asyncNoop,
    loadSession: noop,
    deleteSession: asyncNoop,
    removeSession: asyncNoop,
    toggleSessionPin: asyncNoop,
  }),
}))

jest.mock('./hooks/useEntries', () => ({
  useEntries: () => ({
    entries: mockEntries,
    fetchEntries: asyncNoop,
    addEntry: asyncNoop,
    updateEntry: asyncNoop,
    updateEntryEmoji: asyncNoop,
    updateEntryDate: asyncNoop,
    renameTag: asyncNoop,
    deleteTag: asyncNoop,
    addTagToEntries: asyncNoop,
    removeTagFromEntries: asyncNoop,
    applyEntries: asyncNoop,
    undoLastChange: noop,
    redoLastChange: noop,
    canUndo: false,
    canRedo: false,
  }),
}))

jest.mock('./hooks/useEntryFilter', () => ({
  useEntryFilter: () => ({
    searchContent: '',
    setSearchContent: noop,
    fuzzySearchEnabled: false,
    setFuzzySearchEnabled: noop,
    selectedTag: 'all',
    setSelectedTag: noop,
    systemTags: [],
    availableTags: [],
    pickerTags: [],
    visibleEntries: mockEntries,
  }),
}))

jest.mock('./hooks/useNoteAI', () => ({
  useNoteAI: () => ({
    aiLoading: false,
    assistantOpen: false,
    instruction: '',
    setInstruction: noop,
    apiKeyInput: '',
    setApiKeyInput: noop,
    requiresApiKey: false,
    changeApiKey: noop,
    error: '',
    openAssistant: asyncNoop,
    closeAssistant: noop,
    clearInstruction: noop,
    submitInstruction: asyncNoop,
  }),
}))

jest.mock('../../services/tagPinPreferences', () => ({
  getTagPinPreferences: async () => [],
  saveTagPinPreferences: async () => {},
}))

jest.mock('../../services/firestoreHarnessStorage', () => ({
  createFirestoreHarnessStorage: () => ({}),
}))

jest.mock('../../components/HeaderPortal', () => ({
  HeaderPortal: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}))

class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}

beforeAll(() => {
  Object.defineProperty(window, 'ResizeObserver', {
    configurable: true,
    value: ResizeObserverStub,
  })
})

const renderDashboard = () => render(<Dashboard explorerExpanded setExplorerExpanded={jest.fn()} />)

// The docked note renders a second Card instance alongside the notes list, so
// every assertion here is scoped to the chat panel to avoid matching both.
const getDock = () => screen.getByTestId('docked-note')

describe('Dashboard split horizontal note dock', () => {
  it('opens the note in the chat panel from the note options menu', () => {
    renderDashboard()

    expect(screen.queryByTestId('docked-note')).toBeNull()

    const notesList = screen.getByRole('region', { name: 'Notes' })
    fireEvent.click(within(notesList).getByRole('button', { name: 'Options' }))
    fireEvent.click(within(notesList).getByRole('menuitem', { name: 'Split horizontal' }))

    const dock = getDock()
    expect(within(dock).getByText('Docked note')).toBeTruthy()

    const tabs = screen.getByRole('tablist', { name: 'Chat panel views' })
    expect(
      within(tabs).getByRole('tab', { name: 'Docked note' }).getAttribute('aria-selected')
    ).toBe('true')
    expect(within(tabs).getByRole('tab', { name: 'Chat' }).getAttribute('aria-selected')).toBe(
      'false'
    )
  })

  it('switches between the note and chat tabs and closes the dock', () => {
    renderDashboard()

    const notesList = screen.getByRole('region', { name: 'Notes' })
    fireEvent.click(within(notesList).getByRole('button', { name: 'Options' }))
    fireEvent.click(within(notesList).getByRole('menuitem', { name: 'Split horizontal' }))

    const tabs = screen.getByRole('tablist', { name: 'Chat panel views' })

    fireEvent.click(within(tabs).getByRole('tab', { name: 'Chat' }))
    expect(window.getComputedStyle(getDock()).display).toBe('none')

    fireEvent.click(within(tabs).getByRole('tab', { name: 'Docked note' }))
    expect(window.getComputedStyle(getDock()).display).not.toBe('none')

    fireEvent.click(screen.getByRole('button', { name: 'Close note' }))
    expect(screen.queryByTestId('docked-note')).toBeNull()
    expect(screen.queryByRole('tablist', { name: 'Chat panel views' })).toBeNull()
  })

  it('renders a real note card in the dock that can be opened for editing', () => {
    renderDashboard()

    const notesList = screen.getByRole('region', { name: 'Notes' })
    fireEvent.click(within(notesList).getByRole('button', { name: 'Options' }))
    fireEvent.click(within(notesList).getByRole('menuitem', { name: 'Split horizontal' }))

    const dock = getDock()

    // the docked card is the same editable card as the notes list, not a read-only preview
    expect(within(dock).getByText('Body text')).toBeTruthy()
    expect(within(dock).getByTitle('Copy note')).toBeTruthy()

    fireEvent.click(within(dock).getByText('Body text'))

    expect(dock.querySelector('textarea')).not.toBeNull()
  })

  it('keeps the docked note in a bounded scroll container', () => {
    renderDashboard()

    const notesList = screen.getByRole('region', { name: 'Notes' })
    fireEvent.click(within(notesList).getByRole('button', { name: 'Options' }))
    fireEvent.click(within(notesList).getByRole('menuitem', { name: 'Split horizontal' }))

    const dockStyles = window.getComputedStyle(getDock())

    // The chat panel is a block container, so the dock must bound its own height
    // and scroll internally instead of relying on flex growth.
    expect(dockStyles.height).toBe('100%')
    expect(dockStyles.overflowY).toBe('auto')
    expect(dockStyles.display).toBe('flex')
  })
})
