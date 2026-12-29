import {
  addRecentEmoji,
  getRecentEmojis,
  subscribeToRecentEmojis,
  resetRecentEmojisCache,
  RECENT_EMOJIS_LIMIT,
} from './recentEmojis'

describe('recentEmojis', () => {
  beforeEach(() => {
    window.localStorage.clear()
    resetRecentEmojisCache()
  })

  it('starts empty', () => {
    expect(getRecentEmojis()).toEqual([])
  })

  it('puts the most recently used emoji first and de-duplicates', () => {
    addRecentEmoji('😀')
    addRecentEmoji('🚀')
    addRecentEmoji('😀')

    expect(getRecentEmojis()).toEqual(['😀', '🚀'])
  })

  it('caps the list at the configured limit', () => {
    for (let index = 0; index < RECENT_EMOJIS_LIMIT + 5; index += 1) {
      addRecentEmoji(String.fromCodePoint(0x1f600 + index))
    }

    expect(getRecentEmojis()).toHaveLength(RECENT_EMOJIS_LIMIT)
  })

  it('persists the recent emojis in localStorage', () => {
    addRecentEmoji('🎉')

    expect(JSON.parse(window.localStorage.getItem('mavis.recentEmojis') || '[]')).toEqual(['🎉'])
  })

  it('notifies subscribers as the list changes', () => {
    const listener = jest.fn()
    const unsubscribe = subscribeToRecentEmojis(listener)

    addRecentEmoji('🐙')

    expect(listener).toHaveBeenLastCalledWith(['🐙'])

    unsubscribe()
    addRecentEmoji('🐳')

    expect(listener).toHaveBeenCalledTimes(1)
  })
})
