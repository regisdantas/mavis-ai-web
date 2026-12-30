import React from 'react'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { Chat } from './Chat'
import { useChatAi } from '../context/ChatAiContext'
import { ChatMessage } from '../types/chat'

jest.mock('../context/ChatAiContext', () => ({
  useChatAi: jest.fn(),
}))

jest.mock('react-markdown', () => {
  const ReactRuntime = jest.requireActual('react')

  return {
    __esModule: true,
    default: ({
      children,
      components,
    }: {
      children: string
      components?: {
        table?: (props: { node: unknown; children: React.ReactNode }) => React.ReactNode
      }
    }) => {
      if (children !== 'Markdown table fixture' || !components?.table) {
        return children
      }

      const headerCells = ['First', 'Second', 'Third', 'Fourth'].map((label) =>
        ReactRuntime.createElement('th', { key: label }, label)
      )

      return components.table({
        node: null,
        children: ReactRuntime.createElement(
          'tbody',
          null,
          ReactRuntime.createElement('tr', null, ...headerCells)
        ),
      })
    },
  }
})

jest.mock('remark-gfm', () => jest.fn())

const mockUseChatAi = useChatAi as jest.MockedFunction<typeof useChatAi>

const writeText = jest.fn(async (_text: string) => {})

beforeAll(() => {
  Object.assign(navigator, { clipboard: { writeText } })
})

beforeEach(() => {
  writeText.mockClear()
})

const makeChatAiValue = (messages: ChatMessage[]): ReturnType<typeof useChatAi> =>
  ({
    prompt: '',
    setPrompt: jest.fn(),
    aiInstructions: [],
    skills: [],
    stopHarness: jest.fn(),
    messages,
    isLoading: false,
    sessions: [],
    currentSessionId: null,
    createNewSession: jest.fn(async () => {}),
    loadSession: jest.fn(async () => {}),
    deleteSession: jest.fn(async () => {}),
    removeSession: jest.fn(async () => {}),
    toggleSessionPin: jest.fn(async () => {}),
    sendPrompt: jest.fn(async () => {}),
    deleteMessage: jest.fn(),
    clearMessages: jest.fn(),
    summarizeHistory: jest.fn(async () => {}),
    selectedModel: 'gpt-6-luna',
    setSelectedModel: jest.fn(),
    includeHistory: true,
    setIncludeHistory: jest.fn(),
    harness: {
      enabled: true,
      status: 'idle',
      goal: '',
      tasks: [],
      selectedArtifactPaths: [],
      checkpoints: [],
    },
    artifacts: [],
    toggleSelectedArtifact: jest.fn(async () => {}),
    refreshArtifacts: jest.fn(async () => {}),
    createArtifact: jest.fn(async () => {}),
    patchArtifact: jest.fn(async () => {}),
    revertToCheckpoint: jest.fn(async () => {}),
    setHarnessEnabled: jest.fn(async () => {}),
    runHarnessTask: jest.fn(async () => {}),
  } as unknown as ReturnType<typeof useChatAi>)

describe('Chat', () => {
  it('shows Mavis in the empty conversation state', () => {
    mockUseChatAi.mockReturnValue(makeChatAiValue([]))

    render(
      <Chat
        uid="user-id"
        selectedNotesText=""
        noteTitles={[]}
        notesCount={0}
        clearSelectedNotes={jest.fn()}
      />
    )

    expect(screen.getByText("Hi, I'm Mavis.")).toBeTruthy()
  })

  it('shows message minimap items and scrolls to the bottom when a message arrives', () => {
    const initialMessages: ChatMessage[] = [{ id: 'user-1', role: 'user', content: 'Hello' }]
    mockUseChatAi.mockReturnValue(makeChatAiValue(initialMessages))

    const props = {
      uid: 'user-id',
      selectedNotesText: '',
      noteTitles: [],
      notesCount: 0,
      clearSelectedNotes: jest.fn(),
    }
    const { rerender } = render(<Chat {...props} />)
    const chatHistory = screen.getByRole('log', { name: 'Chat messages' }) as HTMLDivElement
    const minimap = screen.getByRole('group', { name: 'Chat message minimap' }) as HTMLDivElement

    Object.defineProperties(chatHistory, {
      scrollHeight: { configurable: true, value: 1000 },
      clientHeight: { configurable: true, value: 300 },
    })
    Object.defineProperties(minimap, {
      scrollHeight: { configurable: true, value: 1000 },
      clientHeight: { configurable: true, value: 200 },
    })

    const newMessages: ChatMessage[] = [
      ...initialMessages,
      { id: 'assistant-1', role: 'assistant', content: 'Hello back' },
    ]
    mockUseChatAi.mockReturnValue(makeChatAiValue(newMessages))
    rerender(<Chat {...props} />)

    expect(screen.getByLabelText('Go to user message 1')).toBeTruthy()
    expect(screen.getByLabelText('Go to assistant message 2')).toBeTruthy()
    expect(chatHistory.scrollTop).toBe(700)

    chatHistory.scrollTop = 350
    fireEvent.scroll(chatHistory)

    expect(minimap.scrollTop).toBe(400)
  })

  it('prevents horizontal scrolling in Markdown quotes and code blocks', () => {
    mockUseChatAi.mockReturnValue(
      makeChatAiValue([{ id: 'assistant-1', role: 'assistant', content: 'Markdown style fixture' }])
    )

    const props = {
      uid: 'user-id',
      selectedNotesText: '',
      noteTitles: [],
      notesCount: 0,
      clearSelectedNotes: jest.fn(),
    }
    const { getByText } = render(<Chat {...props} />)
    const bubble = getByText('Markdown style fixture')
    const quote = document.createElement('blockquote')
    const codeBlock = document.createElement('pre')

    bubble.append(quote, codeBlock)

    expect(window.getComputedStyle(quote).overflowX).toBe('hidden')
    expect(window.getComputedStyle(quote).overflowWrap).toBe('anywhere')
    expect(window.getComputedStyle(codeBlock).overflowX).toBe('hidden')
    expect(window.getComputedStyle(codeBlock).whiteSpace).toBe('pre-wrap')
    expect(window.getComputedStyle(codeBlock).overflowWrap).toBe('anywhere')
  })

  it('uses content-sized columns inside a scrollable table wrapper', () => {
    mockUseChatAi.mockReturnValue(
      makeChatAiValue([
        { id: 'assistant-table', role: 'assistant', content: 'Markdown table fixture' },
      ])
    )

    const props = {
      uid: 'user-id',
      selectedNotesText: '',
      noteTitles: [],
      notesCount: 0,
      clearSelectedNotes: jest.fn(),
    }
    render(<Chat {...props} />)

    const table = screen.getByRole('table')
    const scrollWrapper = table.parentElement as HTMLElement
    const headerCell = table.querySelector('th') as HTMLElement

    expect(window.getComputedStyle(scrollWrapper).overflowX).toBe('auto')
    expect(window.getComputedStyle(table).tableLayout).toBe('auto')
    expect(window.getComputedStyle(headerCell).minWidth).toBe('8rem')
    expect(window.getComputedStyle(headerCell).overflowWrap).toBe('anywhere')
  })
  it('collapses harness execution details behind a summary until opened', () => {
    mockUseChatAi.mockReturnValue(
      makeChatAiValue([
        {
          id: 'event-1',
          role: 'assistant',
          content: 'Harness execution details',
          harnessDetails: '# Harness run\n\n## System prompt\nbe the agent',
        },
      ])
    )

    render(
      <Chat
        uid="user-id"
        selectedNotesText=""
        noteTitles={[]}
        notesCount={0}
        clearSelectedNotes={jest.fn()}
      />
    )

    const details = screen.getByTestId('harness-details')
    expect(details).toBeTruthy()
    expect(details.tagName.toLowerCase()).toBe('details')
    expect(details.textContent).toContain('Harness execution details')
    expect(details.textContent).toContain('be the agent')
  })

  it('shows the harness goal and task progress', () => {
    const value = makeChatAiValue([])

    value.harness = {
      enabled: true,
      status: 'running',
      goal: 'Summarize the notes',
      tasks: [
        {
          id: '1',
          title: 'Read the notes',
          status: 'in_progress',
          steps: [{ id: '1-1', title: 'Open each note', status: 'done' }],
        },
      ],
      selectedArtifactPaths: [],
      checkpoints: [],
    }

    mockUseChatAi.mockReturnValue(value)

    render(
      <Chat
        uid="user-id"
        selectedNotesText=""
        noteTitles={[]}
        notesCount={0}
        clearSelectedNotes={jest.fn()}
      />
    )

    const panel = screen.getByLabelText('Harness task progress')
    expect(panel.textContent).toContain('Summarize the notes')
    expect(panel.textContent).toContain('Read the notes')
    expect(panel.textContent).toContain('Open each note')
  })

  it('lists session artifacts without selection checkboxes', () => {
    const value = makeChatAiValue([])

    value.artifacts = [
      { path: 'note-1', title: 'Plan', content: 'body' },
      { path: 'note-2', title: 'Summary', content: 'body' },
    ]

    mockUseChatAi.mockReturnValue(value)

    render(
      <Chat
        uid="user-id"
        selectedNotesText=""
        noteTitles={[]}
        notesCount={0}
        clearSelectedNotes={jest.fn()}
      />
    )

    fireEvent.click(screen.getByTitle('Session artifacts'))

    const menu = screen.getByTestId('artifacts-menu')
    expect(menu.textContent).toContain('Plan')
    expect(menu.textContent).toContain('Summary')
    expect(menu.querySelectorAll('input[type="checkbox"]')).toHaveLength(0)
  })

  it('shows the matching note when an artifact is clicked', () => {
    const value = makeChatAiValue([])
    const onShowArtifactNote = jest.fn()

    value.artifacts = [{ path: 'note-1', title: 'Plan', content: 'body' }]
    mockUseChatAi.mockReturnValue(value)

    render(
      <Chat
        uid="user-id"
        selectedNotesText=""
        noteTitles={[]}
        notesCount={0}
        clearSelectedNotes={jest.fn()}
        onShowArtifactNote={onShowArtifactNote}
      />
    )

    fireEvent.click(screen.getByTitle('Session artifacts'))
    fireEvent.click(screen.getByRole('button', { name: /^Plan$/i }))

    expect(onShowArtifactNote).toHaveBeenCalledWith('note-1')
    // the picker closes so the revealed note is visible
    expect(screen.queryByTestId('artifacts-menu')).toBeNull()
  })
  it('groups summarize, include history and clear chat into a chat options menu', () => {
    const value = makeChatAiValue([])
    mockUseChatAi.mockReturnValue(value)

    render(
      <Chat
        uid="user-id"
        selectedNotesText=""
        noteTitles={[]}
        notesCount={0}
        clearSelectedNotes={jest.fn()}
      />
    )

    // collapsed by default: the individual actions are not visible
    expect(screen.queryByText('Summarize chat')).toBeNull()
    expect(screen.queryByText('Clear chat')).toBeNull()

    fireEvent.click(screen.getByTitle('Chat options'))

    const menu = screen.getByRole('menu', { name: 'Chat options' })
    expect(menu).toBeTruthy()
    expect(screen.getByRole('menuitem', { name: /summarize chat/i })).toBeTruthy()
    expect(screen.getByRole('menuitemcheckbox', { name: /include history/i })).toBeTruthy()
    expect(screen.getByRole('menuitem', { name: /clear chat/i })).toBeTruthy()

    fireEvent.click(screen.getByRole('menuitem', { name: /summarize chat/i }))
    expect(value.summarizeHistory).toHaveBeenCalled()
    // choosing an item closes the menu
    expect(screen.queryByRole('menu', { name: 'Chat options' })).toBeNull()

    fireEvent.mouseDown(document.body)
    fireEvent.click(screen.getByTitle('Chat options'))
    fireEvent.click(screen.getByRole('menuitemcheckbox', { name: /include history/i }))
    expect(value.setIncludeHistory).toHaveBeenCalledWith(false)

    fireEvent.mouseDown(document.body)
    fireEvent.click(screen.getByTitle('Chat options'))
    fireEvent.click(screen.getByRole('menuitem', { name: /clear chat/i }))
    expect(value.deleteMessage).toHaveBeenCalledWith('all')
  })

  it('reflects the include history state in the menu', () => {
    const value = makeChatAiValue([])
    value.includeHistory = false
    mockUseChatAi.mockReturnValue(value)

    render(
      <Chat
        uid="user-id"
        selectedNotesText=""
        noteTitles={[]}
        notesCount={0}
        clearSelectedNotes={jest.fn()}
      />
    )

    fireEvent.click(screen.getByTitle('Chat options'))

    expect(
      screen
        .getByRole('menuitemcheckbox', { name: /include history/i })
        .getAttribute('aria-checked')
    ).toBe('false')
  })

  it('shows the harness toggle enabled by default and turns it off', () => {
    const value = makeChatAiValue([])
    mockUseChatAi.mockReturnValue(value)

    render(
      <Chat
        uid="user-id"
        selectedNotesText=""
        noteTitles={[]}
        notesCount={0}
        clearSelectedNotes={jest.fn()}
      />
    )

    const toggle = screen.getByTitle('Disable harness mode')
    expect(toggle.getAttribute('data-harness-enabled')).toBe('true')
    expect(toggle.getAttribute('aria-pressed')).toBe('true')
    expect(screen.getByLabelText('Harness task progress')).toBeTruthy()

    fireEvent.click(toggle)

    expect(value.setHarnessEnabled).toHaveBeenCalledWith(false)
  })

  it('hides the harness progress panel and explains the off state when disabled', () => {
    const value = makeChatAiValue([])
    value.harness = { ...value.harness, enabled: false }
    mockUseChatAi.mockReturnValue(value)

    render(
      <Chat
        uid="user-id"
        selectedNotesText=""
        noteTitles={[]}
        notesCount={0}
        clearSelectedNotes={jest.fn()}
      />
    )

    expect(screen.queryByLabelText('Harness task progress')).toBeNull()
    expect(screen.getByTestId('harness-disabled')).toBeTruthy()
    expect(screen.getByTitle('Enable harness mode')).toBeTruthy()
  })
  it('renders a revert entry as a chat message above the harness details', () => {
    // the order the context persists: checkpoint, then the request, then the details
    const value = makeChatAiValue([
      {
        id: 'cp-1',
        role: 'assistant',
        content: 'Before request: list my books',
        checkpoint: {
          checkpointId: 'cp-1',
          label: 'Before request: list my books',
          artifactCount: 2,
          createdAt: '2026-02-03T12:00:00.000Z',
        },
      },
      { id: 'user-1', role: 'user', content: 'list my books' },
      {
        id: 'run-1',
        role: 'assistant',
        content: 'Harness execution details',
        harnessDetails: '# Harness run',
      },
    ])
    mockUseChatAi.mockReturnValue(value)

    render(
      <Chat
        uid="user-id"
        selectedNotesText=""
        noteTitles={[]}
        notesCount={0}
        clearSelectedNotes={jest.fn()}
      />
    )

    const entry = screen.getByTestId('revert-entry')
    expect(entry.textContent).toContain('Before request: list my books')
    expect(entry.textContent).toContain('2 artifacts')

    // order in the transcript: checkpoint, then the request, then the harness details
    const log = screen.getByRole('log', { name: 'Chat messages' })
    const order = Array.from(log.children)
      .map((child) => child.textContent || '')
      .filter((text) => text.trim())
    const checkpointIndex = order.findIndex((text) => text.includes('Before request'))
    const requestIndex = order.findIndex((text) => text.trim() === 'list my books')
    const detailsIndex = order.findIndex((text) => text.includes('Harness execution details'))

    expect(checkpointIndex).toBeGreaterThanOrEqual(0)
    expect(checkpointIndex).toBeLessThan(requestIndex)
    expect(requestIndex).toBeLessThan(detailsIndex)
  })

  it('reverts artifacts to the checkpoint of that message', () => {
    const value = makeChatAiValue([
      {
        id: 'cp-1',
        role: 'assistant',
        content: 'Before request: list my books',
        checkpoint: {
          checkpointId: 'cp-1',
          label: 'Before request: list my books',
          artifactCount: 0,
          createdAt: '2026-02-03T12:00:00.000Z',
        },
      },
    ])
    mockUseChatAi.mockReturnValue(value)

    render(
      <Chat
        uid="user-id"
        selectedNotesText=""
        noteTitles={[]}
        notesCount={0}
        clearSelectedNotes={jest.fn()}
      />
    )

    fireEvent.click(screen.getByRole('button', { name: /revert/i }))

    expect(value.revertToCheckpoint).toHaveBeenCalledWith('cp-1')
  })

  it('marks a checkpoint as restored and disables its revert button', () => {
    const value = makeChatAiValue([
      {
        id: 'cp-1',
        role: 'assistant',
        content: 'Before request: list my books',
        checkpoint: {
          checkpointId: 'cp-1',
          label: 'Before request: list my books',
          artifactCount: 1,
          createdAt: '2026-02-03T12:00:00.000Z',
          restored: true,
        },
      },
    ])
    mockUseChatAi.mockReturnValue(value)

    render(
      <Chat
        uid="user-id"
        selectedNotesText=""
        noteTitles={[]}
        notesCount={0}
        clearSelectedNotes={jest.fn()}
      />
    )

    expect(screen.getByTestId('revert-entry').textContent).toContain('restored')
    expect(screen.getByRole('button', { name: /restored/i }).hasAttribute('disabled')).toBe(true)
  })
  it('suggests AI Skills when a slash is typed', () => {
    const value = makeChatAiValue([])

    value.skills = [
      {
        id: 's1',
        slug: 'review',
        title: 'Code review',
        description: 'Check the diff',
        instruction: '',
      },
      { id: 's2', slug: 'summarize', title: 'Summarize notes', description: '', instruction: '' },
    ]
    mockUseChatAi.mockReturnValue(value)

    render(
      <Chat
        uid="user-id"
        selectedNotesText=""
        noteTitles={[]}
        notesCount={0}
        clearSelectedNotes={jest.fn()}
      />
    )

    const textarea = screen.getByPlaceholderText(/Ask Mavis/)
    fireEvent.change(textarea, { target: { value: 'please /rev' } })

    const listbox = screen.getByRole('listbox', { name: 'AI Skills suggestions' })
    expect(listbox.textContent).toContain('/review')
    expect(listbox.textContent).not.toContain('/summarize')
  })

  it('inserts the skill reference when a suggestion is chosen', () => {
    const value = makeChatAiValue([])

    value.skills = [
      { id: 's1', slug: 'review', title: 'Code review', description: '', instruction: '' },
    ]
    mockUseChatAi.mockReturnValue(value)

    render(
      <Chat
        uid="user-id"
        selectedNotesText=""
        noteTitles={[]}
        notesCount={0}
        clearSelectedNotes={jest.fn()}
      />
    )

    const textarea = screen.getByPlaceholderText(/Ask Mavis/) as HTMLTextAreaElement
    fireEvent.change(textarea, { target: { value: '/rev' } })
    fireEvent.click(screen.getByRole('option', { name: /\/review/ }))

    expect(value.setPrompt).toHaveBeenCalledWith('/review ')
    expect(screen.queryByRole('listbox', { name: 'AI Skills suggestions' })).toBeNull()
  })

  it('completes the highlighted skill with Tab', () => {
    const value = makeChatAiValue([])

    value.skills = [
      { id: 's1', slug: 'review', title: 'Code review', description: '', instruction: '' },
    ]
    mockUseChatAi.mockReturnValue(value)

    render(
      <Chat
        uid="user-id"
        selectedNotesText=""
        noteTitles={[]}
        notesCount={0}
        clearSelectedNotes={jest.fn()}
      />
    )

    const textarea = screen.getByPlaceholderText(/Ask Mavis/)
    fireEvent.change(textarea, { target: { value: '/rev' } })
    fireEvent.keyDown(textarea, { key: 'Tab' })

    expect(value.setPrompt).toHaveBeenCalledWith('/review ')
  })

  it('dismisses the suggestions with Escape', () => {
    const value = makeChatAiValue([])

    value.skills = [
      { id: 's1', slug: 'review', title: 'Code review', description: '', instruction: '' },
    ]
    mockUseChatAi.mockReturnValue(value)

    render(
      <Chat
        uid="user-id"
        selectedNotesText=""
        noteTitles={[]}
        notesCount={0}
        clearSelectedNotes={jest.fn()}
      />
    )

    const textarea = screen.getByPlaceholderText(/Ask Mavis/)
    fireEvent.change(textarea, { target: { value: '/rev' } })
    fireEvent.keyDown(textarea, { key: 'Escape' })

    expect(screen.queryByRole('listbox', { name: 'AI Skills suggestions' })).toBeNull()
  })
  it('offers a stop button next to the status while the harness runs', () => {
    const value = makeChatAiValue([])

    value.harness = { ...value.harness, status: 'running' }
    mockUseChatAi.mockReturnValue(value)

    render(
      <Chat
        uid="user-id"
        selectedNotesText=""
        noteTitles={[]}
        notesCount={0}
        clearSelectedNotes={jest.fn()}
      />
    )

    expect(screen.getByTestId('harness-status').textContent).toBe('running')

    const stop = screen.getByRole('button', { name: 'Stop the harness' })
    fireEvent.click(stop)

    expect(value.stopHarness).toHaveBeenCalled()
  })

  it('hides the stop button when the harness is idle', () => {
    const value = makeChatAiValue([])

    value.harness = { ...value.harness, status: 'idle' }
    value.isLoading = false
    mockUseChatAi.mockReturnValue(value)

    render(
      <Chat
        uid="user-id"
        selectedNotesText=""
        noteTitles={[]}
        notesCount={0}
        clearSelectedNotes={jest.fn()}
      />
    )

    expect(screen.queryByRole('button', { name: 'Stop the harness' })).toBeNull()
  })

  it('disables the stop button once a stop is in flight', () => {
    const value = makeChatAiValue([])

    value.harness = { ...value.harness, status: 'running' }
    value.isHarnessStopping = true
    mockUseChatAi.mockReturnValue(value)

    render(
      <Chat
        uid="user-id"
        selectedNotesText=""
        noteTitles={[]}
        notesCount={0}
        clearSelectedNotes={jest.fn()}
      />
    )

    const stop = screen.getByRole('button', { name: 'Stop the harness' }) as HTMLButtonElement

    expect(stop.disabled).toBe(true)
    expect(stop.textContent).toContain('Stopping')
  })
  it('renders every AI request as its own expandable entry', () => {
    const value = makeChatAiValue([
      {
        id: 'run-1',
        role: 'assistant',
        content: 'Harness run',
        harnessDetails: '# Harness run\n\n## Requests sent to the AI\n1. Iteration 1',
      },
      {
        id: 'req-1',
        role: 'assistant',
        content: 'Iteration 1 — request 1',
        harnessDetails: '# Iteration 1\n\n## Instruction\nGo\n\n## Context\nSome notes',
      },
      {
        id: 'res-1',
        role: 'assistant',
        content: 'Response to request 1',
        harnessDetails: '{"type":"progress"}',
      },
    ])
    mockUseChatAi.mockReturnValue(value)

    render(
      <Chat
        uid="user-id"
        selectedNotesText=""
        noteTitles={[]}
        notesCount={0}
        clearSelectedNotes={jest.fn()}
      />
    )

    const entries = screen.getAllByTestId('harness-details')
    expect(entries).toHaveLength(3)

    // each entry is a native <details>, so it expands independently
    entries.forEach((entry) => {
      expect(entry.tagName.toLowerCase()).toBe('details')
    })

    // the request carries the full payload the AI received
    const requestEntry = screen.getByText('Iteration 1 — request 1').closest('details')
    expect(requestEntry?.textContent).toContain('## Instruction')
    expect(requestEntry?.textContent).toContain('Some notes')
  })
  it('copies the whole conversation, including harness details, from the chat menu', async () => {
    const value = makeChatAiValue([
      { id: '1', role: 'user', content: 'oi' },
      {
        id: '2',
        role: 'assistant',
        content: 'Iteration 1 — request 1',
        harnessDetails: '# Iteration 1\n\n## Instruction\nGo',
      },
    ])
    mockUseChatAi.mockReturnValue(value)

    render(
      <Chat
        uid="user-id"
        selectedNotesText=""
        noteTitles={[]}
        notesCount={0}
        clearSelectedNotes={jest.fn()}
      />
    )

    fireEvent.click(screen.getByTitle('Chat options'))
    fireEvent.click(screen.getByRole('menuitem', { name: /copy all/i }))

    await waitFor(() => expect(writeText).toHaveBeenCalledTimes(1))

    const copied = writeText.mock.calls[0][0]
    expect(copied).toContain('=== USER ===')
    expect(copied).toContain('oi')
    // the collapsed harness payload is part of the copy
    expect(copied).toContain('## Instruction')
    expect(copied).toContain('Go')
  })

  it('disables copy all when there is nothing to copy', () => {
    const value = makeChatAiValue([])
    mockUseChatAi.mockReturnValue(value)

    render(
      <Chat
        uid="user-id"
        selectedNotesText=""
        noteTitles={[]}
        notesCount={0}
        clearSelectedNotes={jest.fn()}
      />
    )

    fireEvent.click(screen.getByTitle('Chat options'))

    const copyAll = screen.getByRole('menuitem', { name: /copy all/i }) as HTMLButtonElement

    expect(copyAll.disabled).toBe(true)
  })

  it('closes the menu after copying', async () => {
    const value = makeChatAiValue([{ id: '1', role: 'user', content: 'oi' }])
    mockUseChatAi.mockReturnValue(value)

    render(
      <Chat
        uid="user-id"
        selectedNotesText=""
        noteTitles={[]}
        notesCount={0}
        clearSelectedNotes={jest.fn()}
      />
    )

    fireEvent.click(screen.getByTitle('Chat options'))
    fireEvent.click(screen.getByRole('menuitem', { name: /copy all/i }))

    await waitFor(() => expect(screen.queryByRole('menu', { name: 'Chat options' })).toBeNull())
  })

  it('hides the chat while a docked note tab is active', () => {
    mockUseChatAi.mockReturnValue(
      makeChatAiValue([{ id: 'user-1', role: 'user', content: 'Hello' }])
    )

    const props = {
      uid: 'user-id',
      selectedNotesText: '',
      noteTitles: [],
      notesCount: 0,
      clearSelectedNotes: jest.fn(),
      noteDocked: true,
    }
    const { rerender } = render(<Chat {...props} activeTab="note" />)

    expect(window.getComputedStyle(screen.getByTestId('chat-container')).display).toBe('none')

    rerender(<Chat {...props} activeTab="chat" />)

    expect(window.getComputedStyle(screen.getByTestId('chat-container')).display).not.toBe('none')
  })
})
