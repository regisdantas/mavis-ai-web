import { getAIErrorMessage, isAIConnectionError } from './aiErrors'

describe('AI connection errors', () => {
  it('suggests checking the saved API key when the SDK cannot connect', () => {
    const error = new Error('Connection error.')
    error.name = 'APIConnectionError'

    expect(isAIConnectionError(error)).toBe(true)
    expect(getAIErrorMessage(error)).toContain('saved API key')
  })
})
