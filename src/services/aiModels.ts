export const AVAILABLE_AI_MODELS = [
  'gpt-6-luna',
  'gpt-5-mini',
  'gpt-5.6-terra',
  'gpt-5.6-sol',
] as const
export const DEFAULT_AI_MODEL = AVAILABLE_AI_MODELS[0]

export function normalizeAIModel(model?: string): string {
  return AVAILABLE_AI_MODELS.find((availableModel) => availableModel === model) || DEFAULT_AI_MODEL
}
