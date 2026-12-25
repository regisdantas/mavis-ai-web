import { ChatMessage } from '../types/chat'

/**
 * Flattens a whole conversation into plain text for copying.
 *
 * Harness runs are the reason this exists: the useful material lives in the
 * `harnessDetails` of the recorded requests, which are collapsed in the UI. This
 * expands everything, in order, so a run can be pasted elsewhere for review.
 */
export const formatConversationForClipboard = (messages: ChatMessage[]): string => {
  const sections = messages.flatMap((message) => {
    if (message.checkpoint) {
      const { label, artifactCount, createdAt, restored } = message.checkpoint

      return [
        [
          '=== CHECKPOINT ===',
          label,
          `${artifactCount} artifact(s) · ${new Date(createdAt).toLocaleString()}${
            restored ? ' · restored' : ''
          }`,
        ].join('\n'),
      ]
    }

    const heading = message.role === 'user' ? 'USER' : 'ASSISTANT'

    if (message.harnessDetails) {
      return [[`=== ${heading}: ${message.content} ===`, message.harnessDetails].join('\n')]
    }

    const tokenLine = message.tokens
      ? `\n(tokens in: ${message.tokens.input} out: ${message.tokens.output})`
      : ''

    return [[`=== ${heading} ===`, `${message.content}${tokenLine}`].join('\n')]
  })

  return sections.join('\n\n')
}
