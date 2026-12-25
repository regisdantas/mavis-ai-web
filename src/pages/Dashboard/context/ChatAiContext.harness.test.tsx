import React from 'react'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { ThemeProvider } from 'styled-components'
import { lightTheme } from '../../../styles/theme'
import { ChatAiProvider, useChatAi } from './ChatAiContext'
import { HarnessNote, HarnessStorage } from '../../../services/harnessEngine'
import { IEntry } from '../hooks/useEntries'

jest.mock('../../../services/aiService', () => ({ executeAI: jest.fn() }))

const mockUpdateSession = jest.fn(async () => {})

jest.mock('../hooks/useChatSessions', () => {
  // jest hoists this factory above the module-level helpers, so everything it needs
  // is defined inside it.
  const sessions = [
    {
      id: 'session-1',
      title: 'New Chat',
      createdAt: '2026-02-03T09:00:00.000Z',
      updatedAt: '2026-02-03T09:00:00.000Z',
      model: 'gpt-6-luna',
      selectedPromptIds: [],
      messages: [],
      pinned: false,
    },
  ]

  return {
    useChatSessions: () => ({
      sessions,
      setSessions: jest.fn(),
      fetchSessions: jest.fn(async () => {}),
      createSession: async () => {
        const session = {
          id: `session-${sessions.length + 1}`,
          title: 'New Chat',
          createdAt: '2026-02-03T09:00:00.000Z',
          updatedAt: '2026-02-03T09:00:00.000Z',
          model: 'gpt-6-luna',
          selectedPromptIds: [],
          messages: [],
          pinned: false,
        }

        sessions.push(session)

        return session
      },
      updateSession: (...args: unknown[]) =>
        (mockUpdateSession as (...a: unknown[]) => unknown)(...args),
      deleteSession: jest.fn(async () => {}),
    }),
  }
})

const { executeAI } = jest.requireMock('../../../services/aiService')

const makeStorage = (seed: HarnessNote[] = []) => {
  const notes = [...seed]
  let counter = 100

  const storage: HarnessStorage = {
    listNotes: async () => notes.map((note) => ({ ...note })),
    listSessions: async () => [],
    createNote: async ({ title, text, tags, date, sessionId }) => {
      counter += 1
      const note: HarnessNote = {
        id: `note-${counter}`,
        title,
        text,
        tags,
        date: date || '2026-02-03',
        sessionId,
      }
      notes.push(note)
      return { ...note }
    },
    updateNote: async (id, update) => {
      const index = notes.findIndex((note) => note.id === id)
      notes[index] = { ...notes[index], ...update }
      return { ...notes[index] }
    },
    deleteNote: async () => {},
    currentDate: () => '2026-02-03',
  }

  return { storage, notes }
}

const Probe: React.FC = () => {
  const {
    harness,
    artifacts,
    runHarnessTask,
    messages,
    setHarnessEnabled,
    sendPrompt,
    setPrompt,
    prompt,
    createNewSession,
    stopHarness,
    isHarnessStopping,
  } = useChatAi()

  return (
    <div>
      <span data-testid="status">{harness.status}</span>
      <span data-testid="enabled">{String(harness.enabled)}</span>
      <span data-testid="goal">{harness.goal}</span>
      <span data-testid="question">{harness.question ?? ''}</span>
      <span data-testid="artifacts">{artifacts.map((a) => a.title).join(',')}</span>
      <span data-testid="checkpoints">
        {harness.checkpoints.map((checkpoint) => checkpoint.label).join(',')}
      </span>
      <span data-testid="tasks">
        {harness.tasks.map((task) => `${task.title}:${task.status}`).join('|')}
      </span>
      <span data-testid="messages">{messages.map((m) => m.content).join(' ~ ')}</span>
      <span data-testid="message-order">
        {messages
          .map((message) =>
            message.checkpoint
              ? 'checkpoint'
              : message.harnessDetails
              ? 'harness-details'
              : message.role
          )
          .join(' > ')}
      </span>
      <span data-testid="request-bodies">
        {messages
          .filter((message) => message.harnessDetails)
          .map((message) => message.harnessDetails)
          .join(' ||| ')}
      </span>
      <span data-testid="transcript">
        {messages.filter((message) => message.harnessDetails).length}
      </span>
      <button onClick={() => void runHarnessTask('Create a plan note')}>run</button>
      <button onClick={() => void runHarnessTask('the books collection')}>answer</button>
      <button onClick={() => void setHarnessEnabled(false)}>disable</button>
      <button onClick={() => void createNewSession()}>new-session</button>
      <button onClick={() => stopHarness()}>stop</button>
      <span data-testid="stopping">{String(isHarnessStopping)}</span>
      <input
        data-testid="prompt"
        value={prompt}
        onChange={(event) => setPrompt(event.target.value)}
      />
      <button onClick={() => void sendPrompt()}>send</button>
    </div>
  )
}

const renderProbe = (storage: HarnessStorage, entries: IEntry[] = []) =>
  render(
    <ThemeProvider theme={lightTheme}>
      <ChatAiProvider
        uid="user-1"
        selectedNotesText=""
        noteTitles={[]}
        clearSelectedNotes={jest.fn()}
        entries={entries}
        harnessStorage={storage}
      >
        <Probe />
      </ChatAiProvider>
    </ThemeProvider>
  )

/** Firestore throws on `undefined`, so nothing persisted may contain it. */
const findUndefinedPaths = (value: unknown, path = ''): string[] => {
  if (value === undefined) {
    return [path || '(root)']
  }

  if (Array.isArray(value)) {
    return value.flatMap((item, index) => findUndefinedPaths(item, `${path}[${index}]`))
  }

  if (value !== null && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, entryValue]) =>
      findUndefinedPaths(entryValue, path ? `${path}.${key}` : key)
    )
  }

  return []
}

const persistedSessions = (): unknown[] =>
  mockUpdateSession.mock.calls.map((call) => (call as unknown[])[0])

describe('ChatAiProvider harness loop', () => {
  beforeEach(() => {
    executeAI.mockReset()
    mockUpdateSession.mockClear()
  })

  it('never persists an undefined value when the harness completes', async () => {
    const { storage } = makeStorage()

    executeAI.mockResolvedValueOnce({
      output_text: JSON.stringify({
        type: 'progress',
        state: 'complete',
        message: 'All done',
        tasks: [],
      }),
    })

    renderProbe(storage)
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    fireEvent.click(screen.getByText('run'))
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('completed'))

    const sessions = persistedSessions()
    expect(sessions.length).toBeGreaterThan(0)
    sessions.forEach((session) => expect(findUndefinedPaths(session)).toEqual([]))
  })

  it('never persists an undefined value when the agent reply is unreadable', async () => {
    const { storage } = makeStorage()

    executeAI.mockResolvedValue({ output_text: 'not json at all' })

    renderProbe(storage)
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    fireEvent.click(screen.getByText('run'))
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('error'))

    const sessions = persistedSessions()
    expect(sessions.length).toBeGreaterThan(0)
    sessions.forEach((session) => expect(findUndefinedPaths(session)).toEqual([]))
  })

  it('never persists an undefined value across ask, answer, finish and resume', async () => {
    const { storage } = makeStorage()

    // 1. the harness asks a question
    executeAI.mockResolvedValueOnce({
      output_text: JSON.stringify({
        type: 'progress',
        state: 'question',
        message: 'I need the collection name',
        question: 'Which collection holds your books?',
        tasks: [{ title: 'Find the books note', status: 'in_progress', steps: [] }],
      }),
    })
    // 2. after the answer it completes
    executeAI.mockResolvedValueOnce({
      output_text: JSON.stringify({
        type: 'progress',
        state: 'complete',
        message: 'You read three books',
        tasks: [{ title: 'Find the books note', status: 'done', steps: [] }],
      }),
    })
    // 3. a brand new request on the same session
    executeAI.mockResolvedValue({
      output_text: JSON.stringify({
        type: 'progress',
        state: 'complete',
        message: 'Second answer',
        tasks: [],
      }),
    })

    renderProbe(storage)
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    fireEvent.click(screen.getByText('run'))
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('waiting'))

    // answer the pending question -> the stale `question` must not leak into the next write
    fireEvent.click(screen.getByText('answer'))
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('completed'))

    // and a fresh run after a completed task resumes from a cleaner state
    fireEvent.click(screen.getByText('run'))
    await waitFor(() =>
      expect(screen.getByTestId('messages').textContent).toContain('Second answer')
    )

    const sessions = persistedSessions()
    expect(sessions.length).toBeGreaterThan(2)
    sessions.forEach((session) => expect(findUndefinedPaths(session)).toEqual([]))
  })

  it('never persists an undefined value while paused for a question', async () => {
    const { storage } = makeStorage()

    executeAI.mockResolvedValueOnce({
      output_text: JSON.stringify({
        type: 'progress',
        state: 'question',
        message: 'I need a decision',
        question: 'Which collection?',
        tasks: [],
      }),
    })

    renderProbe(storage)
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    fireEvent.click(screen.getByText('run'))
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('waiting'))

    persistedSessions().forEach((session) => expect(findUndefinedPaths(session)).toEqual([]))

    // the question is kept while waiting, and removed once the run is resumed and finished
    expect(screen.getByTestId('question').textContent).toBe('Which collection?')
  })

  it('runs tools, records the artifact and completes the goal', async () => {
    const { storage } = makeStorage()

    executeAI
      .mockResolvedValueOnce({
        output_text: JSON.stringify({
          type: 'progress',
          state: 'continue',
          message: 'Starting',
          tasks: [{ title: 'Write the note', status: 'in_progress', steps: [] }],
        }),
      })
      .mockResolvedValueOnce({
        output_text: JSON.stringify({
          type: 'tool',
          name: 'create_artifact',
          title: 'Plan',
          content: 'Step one',
        }),
      })
      .mockResolvedValueOnce({
        output_text: JSON.stringify({
          type: 'progress',
          state: 'complete',
          message: 'All done',
          tasks: [{ title: 'Write the note', status: 'done', steps: [] }],
        }),
      })

    renderProbe(storage)

    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    fireEvent.click(screen.getByText('run'))

    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('completed'))

    expect(screen.getByTestId('goal').textContent).toBe('Create a plan note')
    expect(screen.getByTestId('artifacts').textContent).toBe('Plan')
    expect(screen.getByTestId('tasks').textContent).toBe('Write the note:done')
    expect(screen.getByTestId('messages').textContent).toContain('All done')
    // the run header plus one expandable request/response pair per AI call (3 calls)
    expect(screen.getByTestId('transcript').textContent).toBe('7')
  })

  it('asks a question and waits for the answer', async () => {
    const { storage } = makeStorage()

    executeAI.mockResolvedValueOnce({
      output_text: JSON.stringify({
        type: 'progress',
        state: 'question',
        message: 'I need a decision',
        question: 'Which collection should I use?',
        tasks: [],
      }),
    })

    renderProbe(storage)
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    fireEvent.click(screen.getByText('run'))

    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('waiting'))

    expect(screen.getByTestId('question').textContent).toBe('Which collection should I use?')
    expect(screen.getByTestId('messages').textContent).toContain('Which collection should I use?')
  })

  it('surfaces an unreadable agent reply as an error state', async () => {
    const { storage } = makeStorage()

    executeAI.mockResolvedValue({ output_text: 'not json' })

    renderProbe(storage)
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    fireEvent.click(screen.getByText('run'))

    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('error'))

    expect(screen.getByTestId('messages').textContent).toContain('invalid harness JSON')
  })
  it('answers directly without running the harness when it is disabled', async () => {
    const { storage } = makeStorage()

    executeAI.mockResolvedValueOnce({
      output_text: 'You read three books.',
      usage: { input_tokens: 5, output_tokens: 3 },
    })

    renderProbe(storage)
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    // disable the harness, then send the same request through the normal chat path
    fireEvent.click(screen.getByText('disable'))
    await waitFor(() => expect(screen.getByTestId('enabled').textContent).toBe('false'))

    fireEvent.change(screen.getByTestId('prompt'), { target: { value: 'list my books' } })
    fireEvent.click(screen.getByText('send'))

    await waitFor(() =>
      expect(screen.getByTestId('messages').textContent).toContain('You read three books.')
    )

    // the direct path keeps the harness idle and writes no transcript message
    expect(screen.getByTestId('status').textContent).toBe('idle')
    expect(screen.getByTestId('transcript').textContent).toBe('0')
    expect(executeAI).toHaveBeenCalledTimes(1)
  })
  it('retries after a concatenated reply instead of failing the run', async () => {
    const { storage } = makeStorage()

    // 1. the model returns several actions glued together
    executeAI.mockResolvedValueOnce({
      output_text: '{"type":"tool","name":"list_context"}{"type":"tool","name":"list_context"}',
    })
    // 2. it then behaves and finishes
    executeAI.mockResolvedValueOnce({
      output_text: JSON.stringify({
        type: 'progress',
        state: 'complete',
        message: 'Resumo pronto',
        tasks: [],
      }),
    })

    renderProbe(storage)
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    fireEvent.click(screen.getByText('run'))

    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('completed'))

    expect(screen.getByTestId('messages').textContent).toContain('Resumo pronto')
    // the loop told the agent what went wrong instead of dying: header + 2 pairs
    expect(screen.getByTestId('transcript').textContent).toBe('5')
    expect(executeAI).toHaveBeenCalledTimes(2)
  })

  it('gives up with a clear message after repeated unreadable replies', async () => {
    const { storage } = makeStorage()

    executeAI.mockResolvedValue({ output_text: 'not json at all' })

    renderProbe(storage)
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    fireEvent.click(screen.getByText('run'))

    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('error'))

    const messages = screen.getByTestId('messages').textContent || ''
    expect(messages).toContain('could not produce a single valid action')
    // the payload is a plain-language message, not a raw provider dump
    expect(messages).not.toContain('platform.openai.com')
  })

  it('shows an actionable message when OpenAI flags the content', async () => {
    const { storage } = makeStorage()
    const policyError = new Error(
      '400 Invalid prompt: your prompt was flagged as potentially violating our usage policy.'
    )
    Object.assign(policyError, { status: 400, name: 'BadRequestError' })

    executeAI.mockRejectedValue(policyError)

    renderProbe(storage)
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    fireEvent.click(screen.getByText('run'))

    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('error'))

    const messages = screen.getByTestId('messages').textContent || ''
    expect(messages).toContain('usage policy')
    expect(messages).toContain('Edit that note')
  })
  it('places the checkpoint before the user request and the harness details', async () => {
    const { storage } = makeStorage()

    executeAI.mockResolvedValueOnce({
      output_text: JSON.stringify({
        type: 'progress',
        state: 'complete',
        message: 'Pronto',
        tasks: [],
      }),
    })

    renderProbe(storage)
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    fireEvent.click(screen.getByText('run'))
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('completed'))

    // run header, then the request, its response, and finally the visible answer
    expect(screen.getByTestId('message-order').textContent).toBe(
      'checkpoint > user > harness-details > harness-details > harness-details > assistant'
    )
  })

  it('keeps the checkpoint first when the run ends with a question', async () => {
    const { storage } = makeStorage()

    executeAI.mockResolvedValueOnce({
      output_text: JSON.stringify({
        type: 'progress',
        state: 'question',
        message: 'Preciso de mais contexto',
        question: 'Quais notas?',
        tasks: [],
      }),
    })

    renderProbe(storage)
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    fireEvent.click(screen.getByText('run'))
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('waiting'))

    expect(screen.getByTestId('message-order').textContent).toBe(
      'checkpoint > user > harness-details > harness-details > harness-details > assistant'
    )
  })
  it('clears the whole harness state when a new session starts', async () => {
    const { storage } = makeStorage()

    executeAI.mockResolvedValue({
      output_text: JSON.stringify({
        type: 'progress',
        state: 'complete',
        message: 'Pronto',
        tasks: [{ title: 'Escrever', status: 'done', steps: [] }],
      }),
    })

    renderProbe(storage)
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    fireEvent.click(screen.getByText('run'))
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('completed'))

    // the run left a goal and a task behind
    expect(screen.getByTestId('goal').textContent).toBe('Create a plan note')
    expect(screen.getByTestId('tasks').textContent).toContain('Escrever:done')

    fireEvent.click(screen.getByText('new-session'))

    await waitFor(() => expect(screen.getByTestId('goal').textContent).toBe(''))
    expect(screen.getByTestId('tasks').textContent).toBe('')
    expect(screen.getByTestId('artifacts').textContent).toBe('')
    expect(screen.getByTestId('messages').textContent).toBe('')
    expect(screen.getByTestId('status').textContent).toBe('idle')
    // the toggle keeps its setting: clearing the run is not the same as disabling it
    expect(screen.getByTestId('enabled').textContent).toBe('true')
  })
  it('lists AI Instructions in the prompt instead of inlining their text', async () => {
    const { storage } = makeStorage()
    const instructions: IEntry[] = [
      {
        uid: 'user-1',
        id: 'i1',
        date: '2026-02-01',
        createdAt: '2026-02-01T00:00:00.000Z',
        content: JSON.stringify({
          title: 'House style',
          text: 'Always answer in Portuguese.',
          tags: ['ai-instructions'],
        }),
      },
      {
        uid: 'user-1',
        id: 'i2',
        date: '2026-02-01',
        createdAt: '2026-02-01T00:00:00.000Z',
        content: JSON.stringify({
          title: 'Legacy tone',
          text: 'Be concise.',
          tags: ['prompts'],
        }),
      },
      {
        uid: 'user-1',
        id: 'n1',
        date: '2026-02-01',
        createdAt: '2026-02-01T00:00:00.000Z',
        content: JSON.stringify({ title: 'Notes', text: 'not an instruction', tags: ['ideas'] }),
      },
    ]

    executeAI.mockResolvedValueOnce({
      output_text: JSON.stringify({
        type: 'progress',
        state: 'complete',
        message: 'Pronto',
        tasks: [],
      }),
    })

    renderProbe(storage, instructions)
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    fireEvent.click(screen.getByText('run'))
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('completed'))

    // the prompt carries an index with ids, from both the new and legacy tags...
    const context = (executeAI.mock.calls[0][3] as string) || ''
    expect(context).toContain('AI Instructions available')
    expect(context).toContain('House style (id: i1)')
    expect(context).toContain('Legacy tone (id: i2)')
    expect(context).not.toContain('not an instruction')

    // ...but never the instruction text itself, which the agent reads on demand
    expect(context).not.toContain('Always answer in Portuguese.')
    expect(context).not.toContain('Be concise.')
  })
  it('loads the referenced skill so the agent can follow it', async () => {
    const { storage } = makeStorage()
    const entries: IEntry[] = [
      {
        uid: 'user-1',
        id: 'skill-1',
        date: '2026-02-01',
        createdAt: '2026-02-01T00:00:00.000Z',
        content: JSON.stringify({
          title: 'Weekly review',
          text: '1. Read the journals\n2. List wins and blockers',
          tags: ['ai-skills'],
          skillSlug: 'weekly-review',
          description: 'Summarize the week',
        }),
      },
    ]

    executeAI.mockResolvedValueOnce({
      output_text: JSON.stringify({
        type: 'progress',
        state: 'complete',
        message: 'Feito',
        tasks: [],
      }),
    })

    renderProbe(storage, entries)
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    fireEvent.change(screen.getByTestId('prompt'), { target: { value: '/weekly-review' } })
    fireEvent.click(screen.getByText('send'))

    await waitFor(() => expect(screen.getByTestId('messages').textContent).toContain('Feito'))

    // the skill's instructions travelled with the request
    const context = (executeAI.mock.calls[0][3] as string) || ''
    expect(context).toContain('Referenced AI Skills')
    expect(context).toContain('/weekly-review')
    expect(context).toContain('List wins and blockers')
  })

  it('does not inject unrelated skills', async () => {
    const { storage } = makeStorage()
    const entries: IEntry[] = [
      {
        uid: 'user-1',
        id: 'skill-1',
        date: '2026-02-01',
        createdAt: '2026-02-01T00:00:00.000Z',
        content: JSON.stringify({
          title: 'Weekly review',
          text: 'secret procedure',
          tags: ['ai-skills'],
          skillSlug: 'weekly-review',
        }),
      },
    ]

    executeAI.mockResolvedValueOnce({
      output_text: JSON.stringify({
        type: 'progress',
        state: 'complete',
        message: 'Feito',
        tasks: [],
      }),
    })

    renderProbe(storage, entries)
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    fireEvent.change(screen.getByTestId('prompt'), { target: { value: 'just a summary' } })
    fireEvent.click(screen.getByText('send'))

    await waitFor(() => expect(screen.getByTestId('messages').textContent).toContain('Feito'))

    const context = (executeAI.mock.calls[0][3] as string) || ''
    expect(context).not.toContain('secret procedure')
  })
  it('stops the loop and skips the remaining tools when asked', async () => {
    const { storage, notes } = makeStorage()

    // The stop is requested while the first agent request is in flight, which is what
    // the user can actually do: the button is only visible during a run.
    const firstGate: { release: (() => void) | null } = { release: null }

    executeAI.mockImplementationOnce(async () => {
      await new Promise<void>((resolve) => {
        firstGate.release = resolve
      })

      return {
        output_text: JSON.stringify({
          type: 'tool',
          name: 'create_artifact',
          title: 'Should not be created',
          content: 'body',
        }),
      }
    })

    renderProbe(storage)
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    fireEvent.click(screen.getByText('run'))
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('running'))

    // ask to stop, then let the in-flight request finish
    fireEvent.click(screen.getByText('stop'))
    await waitFor(() => expect(screen.getByTestId('stopping').textContent).toBe('true'))

    firstGate.release?.()

    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    // the tool that arrived after the stop was never executed
    expect(notes).toHaveLength(0)
    expect(screen.getByTestId('artifacts').textContent).toBe('')
    expect(screen.getByTestId('messages').textContent).toContain('Harness stopped.')
    // the stop flag is cleared for the next run
    expect(screen.getByTestId('stopping').textContent).toBe('false')
  })

  it('keeps all previously completed work when stopped', async () => {
    const { storage, notes } = makeStorage()

    const secondGate: { release: (() => void) | null } = { release: null }

    executeAI
      .mockResolvedValueOnce({
        output_text: JSON.stringify({
          type: 'tool',
          name: 'create_artifact',
          title: 'Already done',
          content: 'kept',
        }),
      })
      .mockImplementationOnce(async () => {
        await new Promise<void>((resolve) => {
          secondGate.release = resolve
        })

        return {
          output_text: JSON.stringify({
            type: 'tool',
            name: 'create_artifact',
            title: 'Never created',
            content: 'dropped',
          }),
        }
      })

    renderProbe(storage)
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    fireEvent.click(screen.getByText('run'))
    await waitFor(() => expect(screen.getByTestId('artifacts').textContent).toBe('Already done'))
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('running'))

    fireEvent.click(screen.getByText('stop'))
    secondGate.release?.()

    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    // the completed artifact survives; the dropped one was never written
    expect(notes).toHaveLength(1)
    expect(screen.getByTestId('artifacts').textContent).toBe('Already done')
  })
  it('recovers from a model that batches actions for several turns', async () => {
    const { storage } = makeStorage()

    // The real failure: a model emitted ~8 glued actions on three consecutive turns.
    const batched =
      '{"type":"tool","name":"list_context"}{"type":"tool","name":"list_context"}' +
      '{"type":"progress","state":"continue","message":"x","tasks":[]}'

    executeAI
      .mockResolvedValueOnce({ output_text: batched })
      .mockResolvedValueOnce({ output_text: batched })
      .mockResolvedValueOnce({ output_text: batched })
      .mockResolvedValueOnce({ output_text: batched })
      .mockResolvedValueOnce({
        output_text: JSON.stringify({
          type: 'progress',
          state: 'complete',
          message: 'Finalmente',
          tasks: [],
        }),
      })

    renderProbe(storage)
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    fireEvent.click(screen.getByText('run'))

    // four rejections are now survivable, so the run still completes
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('completed'))
    expect(screen.getByTestId('messages').textContent).toContain('Finalmente')
  })

  it('executes the first action of a batched reply instead of stalling', async () => {
    const { storage, notes } = makeStorage()

    // the first action is a real tool; the model glued a second one on
    executeAI
      .mockResolvedValueOnce({
        output_text:
          '{"type":"tool","name":"create_artifact","title":"Feito","content":"body"}' +
          '{"type":"tool","name":"list_context"}',
      })
      .mockResolvedValueOnce({
        output_text: JSON.stringify({
          type: 'progress',
          state: 'complete',
          message: 'ok',
          tasks: [],
        }),
      })

    renderProbe(storage)
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    fireEvent.click(screen.getByText('run'))
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('completed'))

    // the tool actually ran: progress instead of a stalled run
    expect(notes).toHaveLength(1)
    expect(screen.getByTestId('artifacts').textContent).toContain('Feito')

    // and the model is warned about the extra action on the next turn
    const retryInstruction = executeAI.mock.calls[1][2] as string
    expect(retryInstruction).toContain('2 actions in one reply')
    expect(retryInstruction).toContain('Only the first was executed')
  })

  it('keeps a rejected reply retryable with a loud correction', async () => {
    const { storage } = makeStorage()

    executeAI.mockResolvedValueOnce({ output_text: 'not json at all' }).mockResolvedValueOnce({
      output_text: JSON.stringify({
        type: 'progress',
        state: 'complete',
        message: 'ok',
        tasks: [],
      }),
    })

    renderProbe(storage)
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    fireEvent.click(screen.getByText('run'))
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('completed'))

    const retryInstruction = executeAI.mock.calls[1][2] as string
    expect(retryInstruction).toContain('YOUR LAST REPLY WAS REJECTED')
    expect(retryInstruction).toContain('EXACTLY ONE JSON object')
  })

  it('gives up only after the raised budget is exhausted', async () => {
    const { storage } = makeStorage()

    executeAI.mockResolvedValue({ output_text: 'not json' })

    renderProbe(storage)
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    fireEvent.click(screen.getByText('run'))
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('error'))

    // 1 initial attempt + 5 tolerated retries
    expect(executeAI.mock.calls.length).toBe(6)
  })
  it('records the full outbound request for every AI call', async () => {
    const { storage } = makeStorage()

    executeAI
      .mockResolvedValueOnce({
        output_text: JSON.stringify({
          type: 'tool',
          name: 'create_artifact',
          title: 'Plan',
          content: 'Step one',
        }),
      })
      .mockResolvedValueOnce({
        output_text: JSON.stringify({
          type: 'progress',
          state: 'complete',
          message: 'Fim',
          tasks: [],
        }),
      })

    renderProbe(storage)
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    fireEvent.click(screen.getByText('run'))
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('completed'))

    const bodies = screen.getByTestId('request-bodies').textContent || ''

    // the run header names the requests, and each call is captured in full
    expect(bodies).toContain('Requests sent to the AI')
    expect(bodies).toContain('# Iteration 1')
    expect(bodies).toContain('## System prompt')
    expect(bodies).toContain('## Instruction')
    expect(bodies).toContain('## Context')
    expect(bodies).toContain('## Model')

    // the second call carried the first call's activity, which is the useful bit
    expect(bodies).toContain('# Iteration 2')
    expect(bodies).toContain('Harness activity')
  })

  it('records the request even when the AI call fails', async () => {
    const { storage } = makeStorage()

    executeAI.mockRejectedValueOnce(new Error('boom'))

    renderProbe(storage)
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    fireEvent.click(screen.getByText('run'))
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('error'))

    const bodies = screen.getByTestId('request-bodies').textContent || ''

    // the payload that caused the failure was still written down
    expect(bodies).toContain('# Iteration 1')
    expect(bodies).toContain('## Instruction')
  })
  it('keeps every request and response in chronological order', async () => {
    const { storage } = makeStorage()

    // three AI calls, each a tool that does nothing, then a final answer
    executeAI
      .mockResolvedValueOnce({
        output_text: JSON.stringify({ type: 'tool', name: 'list_context' }),
      })
      .mockResolvedValueOnce({
        output_text: JSON.stringify({ type: 'tool', name: 'list_context' }),
      })
      .mockResolvedValueOnce({
        output_text: JSON.stringify({ type: 'tool', name: 'list_context' }),
      })
      .mockResolvedValueOnce({
        output_text: JSON.stringify({
          type: 'progress',
          state: 'complete',
          message: 'done',
          tasks: [],
        }),
      })

    renderProbe(storage)
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    fireEvent.click(screen.getByText('run'))
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('completed'))

    // read the visible order of the run's entries
    const order = (screen.getByTestId('message-order').textContent || '').split(' > ')
    expect(order).toEqual([
      'checkpoint',
      'user',
      'harness-details', // run header
      'harness-details', // request 1
      'harness-details', // response 1
      'harness-details', // request 2
      'harness-details', // response 2
      'harness-details', // request 3
      'harness-details', // response 3
      'harness-details', // request 4
      'harness-details', // response 4
      'assistant', // final answer
    ])
  })

  it('numbers the requests in sent order', async () => {
    const { storage } = makeStorage()

    executeAI
      .mockResolvedValueOnce({
        output_text: JSON.stringify({ type: 'tool', name: 'list_context' }),
      })
      .mockResolvedValueOnce({
        output_text: JSON.stringify({ type: 'tool', name: 'list_context' }),
      })
      .mockResolvedValueOnce({
        output_text: JSON.stringify({
          type: 'progress',
          state: 'complete',
          message: 'done',
          tasks: [],
        }),
      })

    renderProbe(storage)
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('idle'))

    fireEvent.click(screen.getByText('run'))
    await waitFor(() => expect(screen.getByTestId('status').textContent).toBe('completed'))

    const messages = screen.getByTestId('messages').textContent || ''
    const firstRequest = messages.indexOf('Iteration 1 — request 1')
    const firstResponse = messages.indexOf('Response to request 1')
    const secondRequest = messages.indexOf('Iteration 2 — request 2')
    const secondResponse = messages.indexOf('Response to request 2')

    expect(firstRequest).toBeGreaterThanOrEqual(0)
    expect(firstRequest).toBeLessThan(firstResponse)
    expect(firstResponse).toBeLessThan(secondRequest)
    expect(secondRequest).toBeLessThan(secondResponse)
  })
})
