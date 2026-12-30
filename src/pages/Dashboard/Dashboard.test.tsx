import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import Dashboard from './Dashboard'
import { NOTES_SHARE_KEY } from './utils/panelLayout'

const mockEntries: unknown[] = []
const noop = () => {}
const asyncNoop = async () => {}

jest.mock('../../context/AuthContext', () => ({
  UserAuth: () => ({ user: { uid: 'user-1' } }),
}))

jest.mock('./context/DashboardContext', () => ({
  useDashboard: () => ({ selectedDate: null, setSelectedDate: noop }),
}))

jest.mock('./context/ChatAiContext', () => ({
  ChatAiProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  useChatAi: () => ({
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
    systemTags: mockEntries,
    availableTags: mockEntries,
    pickerTags: mockEntries,
    visibleEntries: mockEntries,
  }),
}))

jest.mock('./hooks/useNoteAI', () => ({
  useNoteAI: () => ({}),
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

jest.mock('./components/NotesToolbar', () => ({
  NotesToolbar: () => <div />,
}))

jest.mock('./components/ChatToolbar', () => ({
  ChatToolbar: () => <div />,
}))

jest.mock('./components/NotesList', () => ({
  NotesList: () => <div data-testid="notes-list" />,
}))

jest.mock('./components/Card/Card', () => ({
  Card: () => <div data-testid="note-card" />,
}))

jest.mock('./components/Chat', () => ({
  Chat: () => <div data-testid="chat" />,
}))

jest.mock('./components/ChatSideBar', () => ({
  ChatSideBar: () => <div data-testid="chat-sidebar" />,
}))

jest.mock('./components/ExplorerSideBar', () => ({
  ExplorerSideBar: ({
    sidebarWidth,
    onSidebarWidthChange,
  }: {
    sidebarWidth?: number
    onSidebarWidthChange?: (width: number) => void
  }) => (
    <div
      data-testid="explorer"
      data-width={sidebarWidth}
      data-change={String(typeof onSidebarWidthChange)}
    />
  ),
}))

const firePointerEvent = (target: Element | Window, type: string, clientX: number) => {
  const event = new Event(type, { bubbles: true })
  Object.defineProperty(event, 'clientX', { value: clientX })
  fireEvent(target, event)
}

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

describe('Dashboard panel resizing', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('renders the notes/chat split handle with the stored share', () => {
    window.localStorage.setItem(NOTES_SHARE_KEY, '0.5')

    renderDashboard()

    expect(
      screen
        .getByRole('separator', { name: 'Resize notes and AI chat panels' })
        .getAttribute('aria-valuenow')
    ).toBe('50')
  })

  it('changes the notes share while dragging the split handle', () => {
    renderDashboard()

    const handle = screen.getByRole('separator', { name: 'Resize notes and AI chat panels' })
    expect(handle.getAttribute('aria-valuenow')).toBe('60')

    // panels report no measured width in jsdom, so seed the drag with a fake layout
    const notesPanel = screen.getByTestId('notes-list').parentElement
    const chatPanel = screen.getByTestId('chat').parentElement
    jest.spyOn(notesPanel as HTMLElement, 'getBoundingClientRect').mockReturnValue({
      width: 600,
    } as DOMRect)
    jest.spyOn(chatPanel as HTMLElement, 'getBoundingClientRect').mockReturnValue({
      width: 400,
    } as DOMRect)

    firePointerEvent(handle, 'pointerdown', 500)
    firePointerEvent(window, 'pointermove', 560)

    expect(Number(handle.getAttribute('aria-valuenow'))).toBeGreaterThan(60)

    firePointerEvent(window, 'pointerup', 560)
  })

  it('resizes the split with keyboard controls', () => {
    renderDashboard()

    const handle = screen.getByRole('separator', { name: 'Resize notes and AI chat panels' })

    fireEvent.keyDown(handle, { key: 'ArrowLeft' })

    expect(handle.getAttribute('aria-valuenow')).toBe('58')
  })

  it('hands the explorer sidebar its width and change handler', () => {
    renderDashboard()

    const explorer = screen.getByTestId('explorer')

    expect(explorer.getAttribute('data-width')).toBe('200')
    expect(explorer.getAttribute('data-change')).toBe('function')
  })
})
