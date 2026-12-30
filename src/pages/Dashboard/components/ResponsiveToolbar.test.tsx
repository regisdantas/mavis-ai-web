import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { ChatToolbar } from './ChatToolbar'
import { NotesToolbar } from './NotesToolbar'

const createNotesToolbarProps = (
  overrides: Partial<React.ComponentProps<typeof NotesToolbar>> = {}
): React.ComponentProps<typeof NotesToolbar> => ({
  selectedTag: 'all',
  selectedDate: '2026-01-01',
  searchContent: '',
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
  canUndo: false,
  canRedo: false,
  selectedCount: 0,
  explorerExpanded: false,
  setExplorerExpanded: jest.fn(),
  panelWidth: 320,
  toolbarOffset: 0,
  setMinimized: jest.fn(),
  mobileActive: true,
  notesLocked: true,
  onToggleNotesLock: jest.fn(),
  ...overrides,
})

describe('responsive dashboard toolbar menus', () => {
  it('opens the notes menu from the toolbar beside the logo', () => {
    const originalWidth = window.innerWidth
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 390 })
    const setExplorerExpanded = jest.fn()

    try {
      render(
        <NotesToolbar
          {...createNotesToolbarProps({
            notesLocked: true,
            setExplorerExpanded,
          })}
        />
      )

      const menuButton = screen.getByLabelText('Expand notes menu')
      fireEvent.click(menuButton)

      expect(setExplorerExpanded).toHaveBeenCalledWith(true)
    } finally {
      Object.defineProperty(window, 'innerWidth', {
        configurable: true,
        value: originalWidth,
      })
    }
  })

  it('opens the sessions menu from the toolbar beside the logo', () => {
    const originalWidth = window.innerWidth
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 390 })
    const setMenuExpanded = jest.fn()

    try {
      render(
        <ChatToolbar
          onClearAll={jest.fn()}
          panelWidth={320}
          toolbarOffset={0}
          minimized={false}
          setMinimized={jest.fn()}
          menuExpanded={false}
          setMenuExpanded={setMenuExpanded}
          mobileActive
        />
      )

      const menuButton = screen.getByLabelText('Expand sessions menu')
      fireEvent.click(menuButton)

      expect(setMenuExpanded).toHaveBeenCalledWith(true)
      expect(screen.queryByLabelText('Unlock note editing')).toBeNull()
    } finally {
      Object.defineProperty(window, 'innerWidth', {
        configurable: true,
        value: originalWidth,
      })
    }
  })

  it('places the chat minimize control before its title without the AI icon', () => {
    const originalWidth = window.innerWidth
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 1440 })

    try {
      render(
        <ChatToolbar
          onClearAll={jest.fn()}
          panelWidth={320}
          toolbarOffset={0}
          minimized={false}
          setMinimized={jest.fn()}
          menuExpanded={false}
          setMenuExpanded={jest.fn()}
        />
      )

      const minimizeButton = screen.getByTitle('Minimize chat panel')
      const chatTitle = screen.getByText('Chat')

      expect(
        minimizeButton.compareDocumentPosition(chatTitle) & Node.DOCUMENT_POSITION_FOLLOWING
      ).not.toBe(0)
      expect(chatTitle.querySelector('svg')).toBeNull()
    } finally {
      Object.defineProperty(window, 'innerWidth', {
        configurable: true,
        value: originalWidth,
      })
    }
  })

  it('shows a chat tab alone when no note is docked', () => {
    render(
      <ChatToolbar
        onClearAll={jest.fn()}
        panelWidth={320}
        toolbarOffset={0}
        minimized={false}
        setMinimized={jest.fn()}
        menuExpanded={false}
        setMenuExpanded={jest.fn()}
      />
    )

    expect(screen.queryByRole('tablist')).toBeNull()
    expect(screen.getByText('Chat')).toBeTruthy()
  })

  it('switches between the chat and note tabs and closes the docked note', () => {
    const onTabChange = jest.fn()
    const onCloseDockedNote = jest.fn()

    render(
      <ChatToolbar
        onClearAll={jest.fn()}
        panelWidth={320}
        toolbarOffset={0}
        minimized={false}
        setMinimized={jest.fn()}
        menuExpanded={false}
        setMenuExpanded={jest.fn()}
        dockedNoteTitle=""
        activeTab="note"
        onTabChange={onTabChange}
        onCloseDockedNote={onCloseDockedNote}
      />
    )

    const chatTab = screen.getByRole('tab', { name: 'Chat' })
    const noteTab = screen.getByRole('tab', { name: 'Note' })

    expect(chatTab.getAttribute('aria-selected')).toBe('false')
    expect(noteTab.getAttribute('aria-selected')).toBe('true')

    fireEvent.click(chatTab)
    expect(onTabChange).toHaveBeenCalledWith('chat')

    fireEvent.click(screen.getByRole('button', { name: 'Close note' }))
    expect(onCloseDockedNote).toHaveBeenCalled()
  })

  it('uses the chat title font size for the notes explorer title', () => {
    const originalWidth = window.innerWidth
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 1440 })

    try {
      render(
        <>
          <NotesToolbar {...createNotesToolbarProps()} />
          <ChatToolbar
            onClearAll={jest.fn()}
            panelWidth={320}
            toolbarOffset={0}
            minimized={false}
            setMinimized={jest.fn()}
            menuExpanded={false}
            setMenuExpanded={jest.fn()}
          />
        </>
      )

      expect(window.getComputedStyle(screen.getByText('All')).fontSize).toBe(
        window.getComputedStyle(screen.getByText('Chat')).fontSize
      )
    } finally {
      Object.defineProperty(window, 'innerWidth', {
        configurable: true,
        value: originalWidth,
      })
    }
  })

  it('shows lock and selection state with purple icons but no pressed fill', () => {
    render(<NotesToolbar {...createNotesToolbarProps({ selectedCount: 2, notesLocked: true })} />)

    const lockButton = screen.getByLabelText('Unlock note editing')
    const selectionButton = screen.getByTitle('Deselect all notes')

    expect(lockButton.getAttribute('aria-pressed')).toBe('true')
    expect(selectionButton.getAttribute('aria-pressed')).toBe('true')
    expect(window.getComputedStyle(lockButton).backgroundColor).toBe('transparent')
    expect(window.getComputedStyle(selectionButton).backgroundColor).toBe('transparent')
    expect(window.getComputedStyle(lockButton).color).toBe('rgb(91, 75, 216)')
  })

  it('keeps Add note enabled while note editing is locked', () => {
    const onAddNote = jest.fn()

    render(<NotesToolbar {...createNotesToolbarProps({ onAddNote, notesLocked: true })} />)

    const addButton = screen.getByTitle('Add note')
    fireEvent.click(addButton)

    expect(onAddNote).toHaveBeenCalledTimes(1)
    expect(window.getComputedStyle(addButton).color).toBe('rgb(91, 75, 216)')
  })

  it('renders disabled note-toolbar actions in gray', () => {
    render(<NotesToolbar {...createNotesToolbarProps({ notesLocked: true })} />)

    const disabledActions = [
      'Redo last note change',
      'Undo last note change',
      'Archive selected notes',
      'Delete selected notes',
    ]

    disabledActions.forEach((name) => {
      const button = screen.getByRole('button', { name }) as HTMLButtonElement
      expect(button.disabled).toBe(true)
      expect(window.getComputedStyle(button).color).toBe('rgb(156, 163, 175)')
    })
  })

  it('keeps the clear-search button readable on the search field', () => {
    // The search field sits on the brand color, so its icons stay white even when
    // disabled, instead of turning gray.
    render(<NotesToolbar {...createNotesToolbarProps({ notesLocked: true })} />)

    const clearButton = screen.getByRole('button', { name: 'Clear search' }) as HTMLButtonElement

    expect(clearButton.disabled).toBe(true)
    expect(window.getComputedStyle(clearButton).color).toBe('rgb(255, 255, 255)')
  })

  it('runs global note actions and distinguishes undo from redo by color', () => {
    const onArchiveSelected = jest.fn()
    const onDeleteSelected = jest.fn()
    const onUndo = jest.fn()
    const onRedo = jest.fn()

    const { getByRole } = render(
      <NotesToolbar
        {...createNotesToolbarProps({
          onArchiveSelected,
          onDeleteSelected,
          onUndo,
          onRedo,
          canUndo: true,
          canRedo: true,
          selectedCount: 2,
          notesLocked: false,
        })}
      />
    )

    const toolbar = getByRole('toolbar')
    const toolbarButtonLabels = Array.from(toolbar.querySelectorAll('button')).map((button) =>
      button.getAttribute('aria-label')
    )

    fireEvent.click(screen.getByRole('button', { name: 'Redo last note change' }))
    fireEvent.click(screen.getByRole('button', { name: 'Undo last note change' }))
    fireEvent.click(screen.getByRole('button', { name: 'Archive selected notes' }))
    fireEvent.click(screen.getByRole('button', { name: 'Delete selected notes' }))

    expect(onRedo).toHaveBeenCalledTimes(1)
    expect(onUndo).toHaveBeenCalledTimes(1)
    expect(onArchiveSelected).toHaveBeenCalledTimes(1)
    expect(onDeleteSelected).toHaveBeenCalledTimes(1)
    expect(window.getComputedStyle(screen.getByRole('button', { name: 'Open search' })).color).toBe(
      'rgb(91, 75, 216)'
    )
    expect(
      window.getComputedStyle(screen.getByRole('button', { name: 'Archive selected notes' })).color
    ).toBe('rgb(91, 75, 216)')
    expect(
      window.getComputedStyle(screen.getByRole('button', { name: 'Delete selected notes' })).color
    ).toBe('rgb(220, 38, 38)')
    expect(
      window.getComputedStyle(
        screen.getByRole('button', { name: 'Copy selected or visible notes' })
      ).color
    ).toBe('rgb(113, 109, 134)')
    expect(
      window.getComputedStyle(screen.getByRole('button', { name: 'Deselect all notes' })).color
    ).toBe('rgb(76, 59, 200)')
    expect(
      window.getComputedStyle(screen.getByRole('button', { name: 'Minimize notes panel' })).color
    ).toBe('rgb(156, 163, 175)')
    expect(toolbarButtonLabels[toolbarButtonLabels.length - 1]).toBe('Delete selected notes')
    expect(window.getComputedStyle(toolbar).overflowY).toBe('hidden')
    expect(
      window.getComputedStyle(screen.getByRole('button', { name: 'Undo last note change' })).color
    ).toBe('rgb(220, 38, 38)')
    expect(
      window.getComputedStyle(screen.getByRole('button', { name: 'Redo last note change' })).color
    ).toBe('rgb(113, 133, 232)')
  })

  it.each([390, 1440])(
    'expands search and closes it after search or an outside tap at %i pixels',
    (viewportWidth) => {
      const originalWidth = window.innerWidth
      Object.defineProperty(window, 'innerWidth', { configurable: true, value: viewportWidth })

      try {
        const { container } = render(
          <NotesToolbar {...createNotesToolbarProps({ notesLocked: true })} />
        )
        const searchButton = container.querySelector<HTMLButtonElement>(
          '[aria-label="Open search"]'
        )

        expect(searchButton).not.toBeNull()
        fireEvent.click(searchButton!)
        expect(searchButton?.getAttribute('aria-expanded')).toBe('true')

        fireEvent.keyDown(screen.getByPlaceholderText('Search'), { key: 'Enter' })
        expect(searchButton?.getAttribute('aria-expanded')).toBe('false')

        fireEvent.click(searchButton!)
        fireEvent.pointerDown(document.body)
        expect(searchButton?.getAttribute('aria-expanded')).toBe('false')
      } finally {
        Object.defineProperty(window, 'innerWidth', {
          configurable: true,
          value: originalWidth,
        })
      }
    }
  )

  it('places the fuzzy search toggle before clear and reports its current state', () => {
    const onToggleFuzzySearch = jest.fn()

    render(
      <NotesToolbar
        {...createNotesToolbarProps({
          searchContent: 'hello',
          fuzzySearchEnabled: true,
          onToggleFuzzySearch,
        })}
      />
    )

    const fuzzyButton = screen.getByRole('button', { name: 'Disable fuzzy search' })
    const clearButton = screen.getByRole('button', { name: 'Clear search' })

    expect(fuzzyButton.getAttribute('aria-pressed')).toBe('true')
    expect(
      fuzzyButton.compareDocumentPosition(clearButton) & Node.DOCUMENT_POSITION_FOLLOWING
    ).toBe(Node.DOCUMENT_POSITION_FOLLOWING)

    fireEvent.click(fuzzyButton)
    expect(onToggleFuzzySearch).toHaveBeenCalledTimes(1)
  })
  it('keeps the search field open while a query is present', () => {
    render(<NotesToolbar {...createNotesToolbarProps({ searchContent: 'duna' })} />)

    const container = document.querySelector('[data-search-expanded="true"]')
    expect(container).not.toBeNull()

    const input = screen.getByPlaceholderText('Search') as HTMLInputElement
    expect(input.getAttribute('aria-hidden')).toBe('false')
    expect((input as HTMLInputElement).value).toBe('duna')
  })

  it('keeps the field open when a click lands outside while searching', () => {
    const { rerender } = render(
      <NotesToolbar {...createNotesToolbarProps({ searchContent: '' })} />
    )

    // open the field, then type a query
    fireEvent.click(screen.getByRole('button', { name: 'Open search' }))
    rerender(<NotesToolbar {...createNotesToolbarProps({ searchContent: 'duna' })} />)

    fireEvent.pointerDown(document.body)

    expect(document.querySelector('[data-search-expanded="true"]')).not.toBeNull()
  })

  it('collapses the field once the query is cleared', () => {
    const { rerender } = render(
      <NotesToolbar {...createNotesToolbarProps({ searchContent: 'duna' })} />
    )

    expect(document.querySelector('[data-search-expanded="true"]')).not.toBeNull()

    rerender(<NotesToolbar {...createNotesToolbarProps({ searchContent: '' })} />)

    expect(document.querySelector('[data-search-expanded="true"]')).toBeNull()
  })

  it('clears the query and releases the field from the clear button', () => {
    const onSearchChange = jest.fn()

    render(<NotesToolbar {...createNotesToolbarProps({ searchContent: 'duna', onSearchChange })} />)

    fireEvent.click(screen.getByRole('button', { name: 'Clear search' }))

    expect(onSearchChange).toHaveBeenCalledWith('')
  })
})
