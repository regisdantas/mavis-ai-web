/**
 * Firestore rejects documents containing `undefined` field values. The harness
 * state and chat sessions are user-shaped objects, so strip undefined values
 * recursively before any write.
 */
export const withoutUndefined = <T>(value: T): T => {
  if (Array.isArray(value)) {
    return value.map(withoutUndefined) as unknown as T
  }

  if (value !== null && typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>)
      .filter(([, entryValue]) => entryValue !== undefined)
      .map(([key, entryValue]) => [key, withoutUndefined(entryValue)] as const)

    return Object.fromEntries(entries) as T
  }

  return value
}
