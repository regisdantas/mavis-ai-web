import {
  getAIErrorMessage,
  isAIConnectionError,
  isAIContentPolicyError,
  isAIRateLimitError,
} from './aiErrors'

const makeAPIError = (status: number, message: string, name = 'BadRequestError', code?: string) => {
  const error = new Error(message)
  Object.assign(error, { status, name, ...(code ? { code } : {}) })

  return error
}

describe('AI connection errors', () => {
  it('suggests checking the saved API key when the SDK cannot connect', () => {
    const error = new Error('Connection error.')
    error.name = 'APIConnectionError'

    expect(isAIConnectionError(error)).toBe(true)
    expect(getAIErrorMessage(error)).toContain('saved API key')
  })
})

describe('AI content policy errors', () => {
  // Regression: a journal note quoting sensitive wording made OpenAI reject the
  // replayed content, and the raw provider string was shown to the user.
  const realError = makeAPIError(
    400,
    '400 Invalid prompt: your prompt was flagged as potentially violating our usage policy. Please try again with a different prompt: https://platform.openai.com/docs/guides/reasoning#advice-on-prompting'
  )

  it('detects the real moderation failure', () => {
    expect(isAIContentPolicyError(realError)).toBe(true)
  })

  it('explains what to do instead of leaking the provider text', () => {
    const message = getAIErrorMessage(realError)

    expect(message).toContain('usage policy')
    expect(message).toContain('Edit that note')
    expect(message).not.toContain('platform.openai.com')
  })

  it('detects it from the error code as well', () => {
    expect(
      isAIContentPolicyError(
        makeAPIError(400, 'nope', 'BadRequestError', 'content_policy_violation')
      )
    ).toBe(true)
  })

  it('does not mistake other 400s for a policy error', () => {
    expect(isAIContentPolicyError(makeAPIError(400, 'Invalid value for model'))).toBe(false)
  })
})

describe('AI rate limit errors', () => {
  it('detects a 429 and suggests a smaller model', () => {
    const error = makeAPIError(429, 'Rate limit reached', 'RateLimitError')

    expect(isAIRateLimitError(error)).toBe(true)
    expect(getAIErrorMessage(error)).toContain('rate limiting')
  })

  it('does not treat unrelated errors as rate limits', () => {
    expect(isAIRateLimitError(makeAPIError(400, 'bad request'))).toBe(false)
  })
})
