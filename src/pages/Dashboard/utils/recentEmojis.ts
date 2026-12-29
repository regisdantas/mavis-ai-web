const STORAGE_KEY = 'mavis.recentEmojis'

const MAX_RECENT_EMOJIS = 12

const listeners = new Set<(emojis: string[]) => void>()

let cached: string[] | null = null

const read = (): string[] => {
  if (cached) {
    return cached
  }

  if (typeof window === 'undefined') {
    cached = []
    return cached
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    const parsed = stored ? JSON.parse(stored) : []

    cached = Array.isArray(parsed) ? parsed.filter((emoji) => typeof emoji === 'string') : []
  } catch {
    cached = []
  }

  return cached
}

const write = (emojis: string[]) => {
  cached = emojis

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(emojis))
    } catch {
      // storage may be unavailable (private mode, quota); recents still work in memory
    }
  }

  listeners.forEach((listener) => listener(emojis))
}

export const getRecentEmojis = (): string[] => read()

/** Moves the emoji to the front of the recent list and persists it. */
export const addRecentEmoji = (emoji: string): string[] => {
  if (!emoji) {
    return read()
  }

  const next = [emoji, ...read().filter((recent) => recent !== emoji)].slice(0, MAX_RECENT_EMOJIS)

  write(next)

  return next
}

export const subscribeToRecentEmojis = (listener: (emojis: string[]) => void) => {
  listeners.add(listener)

  return () => {
    listeners.delete(listener)
  }
}

export const RECENT_EMOJIS_LIMIT = MAX_RECENT_EMOJIS

/** Test helper that clears the in-memory cache and listeners. */
export const resetRecentEmojisCache = () => {
  cached = null
}
