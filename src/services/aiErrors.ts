export function isAIConnectionError(error: unknown): boolean {
  return error instanceof Error && error.name === 'APIConnectionError'
}

export function getAIErrorMessage(error: unknown): string {
  if (isAIConnectionError(error)) {
    return 'OpenAI connection failed. Check your network and saved API key. You can replace the key from the note AI assistant.'
  }

  return error instanceof Error ? error.message : 'An unexpected error occurred.'
}
