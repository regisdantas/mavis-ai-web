export const EXPLORER_WIDTH_DEFAULTS = {
  collapsed: 44,
  expanded: 200,
}

export const EXPLORER_WIDTH_LIMITS = { min: 180, max: 360 }

export const NOTES_SHARE_DEFAULTS = 0.6

export const NOTES_SHARE_LIMITS = { min: 0.28, max: 0.72 }

export const EXPLORER_WIDTH_KEY = 'mavis.panelLayout.explorerWidth'

export const NOTES_SHARE_KEY = 'mavis.panelLayout.notesShare'

export const EXPLORER_WIDTH_STEP = 16

export const NOTES_SHARE_STEP = 0.02

export const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

export const readStoredNumber = (key: string, fallback: number, min: number, max: number) => {
  if (typeof window === 'undefined') {
    return fallback
  }

  try {
    const stored = window.localStorage.getItem(key)

    if (stored === null) {
      return fallback
    }

    const parsed = Number(stored)

    return Number.isFinite(parsed) ? clamp(parsed, min, max) : fallback
  } catch {
    return fallback
  }
}

export const writeStoredNumber = (key: string, value: number) => {
  if (typeof window === 'undefined') {
    return
  }

  try {
    window.localStorage.setItem(key, String(value))
  } catch {
    // storage may be unavailable (private mode, quota); layout still works in memory
  }
}
