import { ChatMessage } from '../types/chat'
import { formatConversationForClipboard } from './conversationExport'

describe('formatConversationForClipboard', () => {
  it('includes plain user and assistant messages in order', () => {
    const messages: ChatMessage[] = [
      { id: '1', role: 'user', content: 'oi' },
      { id: '2', role: 'assistant', content: 'olá' },
    ]

    const text = formatConversationForClipboard(messages)

    expect(text).toBe('=== USER ===\noi\n\n=== ASSISTANT ===\nolá')
  })

  it('expands harness details, which the UI normally collapses', () => {
    const messages: ChatMessage[] = [
      { id: '1', role: 'user', content: 'conte as corridas' },
      {
        id: '2',
        role: 'assistant',
        content: 'Harness run',
        harnessDetails: '# Harness run\n\n## Requests sent to the AI',
      },
      {
        id: '3',
        role: 'assistant',
        content: 'Iteration 1 — request 1',
        harnessDetails: '# Iteration 1\n\n## Instruction\nGo',
      },
    ]

    const text = formatConversationForClipboard(messages)

    // the payloads are present, not just their titles
    expect(text).toContain('=== ASSISTANT: Harness run ===')
    expect(text).toContain('## Requests sent to the AI')
    expect(text).toContain('=== ASSISTANT: Iteration 1 — request 1 ===')
    expect(text).toContain('## Instruction')
    expect(text).toContain('Go')
  })

  it('includes checkpoint entries with their label and artifact count', () => {
    const messages: ChatMessage[] = [
      {
        id: 'cp',
        role: 'assistant',
        content: 'Before request: x',
        checkpoint: {
          checkpointId: 'cp',
          label: 'Before request: x',
          artifactCount: 2,
          createdAt: '2026-02-03T12:00:00.000Z',
        },
      },
    ]

    const text = formatConversationForClipboard(messages)

    expect(text).toContain('=== CHECKPOINT ===')
    expect(text).toContain('Before request: x')
    expect(text).toContain('2 artifact(s)')
  })

  it('marks a restored checkpoint', () => {
    const messages: ChatMessage[] = [
      {
        id: 'cp',
        role: 'assistant',
        content: 'Before request: x',
        checkpoint: {
          checkpointId: 'cp',
          label: 'Before request: x',
          artifactCount: 0,
          createdAt: '2026-02-03T12:00:00.000Z',
          restored: true,
        },
      },
    ]

    expect(formatConversationForClipboard(messages)).toContain('restored')
  })

  it('records token usage when present', () => {
    const messages: ChatMessage[] = [
      {
        id: '1',
        role: 'assistant',
        content: 'resposta',
        tokens: { input: 12, output: 7 },
      },
    ]

    const text = formatConversationForClipboard(messages)

    expect(text).toContain('tokens in: 12 out: 7')
  })

  it('keeps the order of every message', () => {
    const messages: ChatMessage[] = [
      { id: 'a', role: 'user', content: 'FIRST' },
      { id: 'b', role: 'assistant', content: 'SECOND' },
      { id: 'c', role: 'user', content: 'THIRD' },
    ]

    const text = formatConversationForClipboard(messages)

    expect(text.indexOf('FIRST')).toBeLessThan(text.indexOf('SECOND'))
    expect(text.indexOf('SECOND')).toBeLessThan(text.indexOf('THIRD'))
  })

  it('returns an empty string for no messages', () => {
    expect(formatConversationForClipboard([])).toBe('')
  })
})
