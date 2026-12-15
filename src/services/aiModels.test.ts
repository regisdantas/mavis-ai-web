import { DEFAULT_AI_MODEL, normalizeAIModel } from './aiModels'

describe('AI models', () => {
  it('uses gpt-6-luna as the default model', () => {
    expect(DEFAULT_AI_MODEL).toBe('gpt-6-luna')
  })

  it('falls back to the default model for unsupported saved models', () => {
    expect(normalizeAIModel('unsupported-model')).toBe('gpt-6-luna')
  })
})
