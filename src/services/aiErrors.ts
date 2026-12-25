const getErrorDetails = (error: unknown) => {
  const record = (error ?? {}) as { name?: unknown; status?: unknown; code?: unknown }
  const message = error instanceof Error ? error.message : ''

  return {
    name: typeof record.name === 'string' ? record.name : '',
    status: typeof record.status === 'number' ? record.status : undefined,
    code: typeof record.code === 'string' ? record.code : '',
    message,
    lowerMessage: message.toLowerCase(),
  }
}

export function isAIConnectionError(error: unknown): boolean {
  return getErrorDetails(error).name === 'APIConnectionError'
}

/**
 * OpenAI rejects content that its moderation flags. It surfaces as a 400 with no
 * dedicated status, so the code and the wording are the only signals available.
 */
export function isAIContentPolicyError(error: unknown): boolean {
  const { status, code, lowerMessage } = getErrorDetails(error)

  if (code === 'content_policy_violation' || code === 'content_filter') {
    return true
  }

  const looksLikePolicy =
    lowerMessage.includes('flagged as potentially violating') ||
    lowerMessage.includes('usage policy') ||
    lowerMessage.includes('content policy')

  return looksLikePolicy && (status === undefined || status === 400)
}

export function isAIRateLimitError(error: unknown): boolean {
  const { name, status, lowerMessage } = getErrorDetails(error)

  return (
    name === 'RateLimitError' ||
    status === 429 ||
    lowerMessage.includes('rate limit') ||
    lowerMessage.includes('429')
  )
}

export function getAIErrorMessage(error: unknown): string {
  if (isAIConnectionError(error)) {
    return 'OpenAI connection failed. Check your network and saved API key. You can replace the key from the note AI assistant.'
  }

  if (isAIContentPolicyError(error)) {
    return 'OpenAI refused this request because the content was flagged by its usage policy. This usually happens when a note quotes sensitive or explicit wording. Edit that note to soften the quoted text, exclude it from the request, and try again.'
  }

  if (isAIRateLimitError(error)) {
    return 'OpenAI is rate limiting this key. Wait a moment and try again, or pick a smaller model.'
  }

  return error instanceof Error ? error.message : 'An unexpected error occurred.'
}
