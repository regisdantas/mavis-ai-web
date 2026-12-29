import React from 'react'
import { render, screen } from '@testing-library/react'
import FloatingEmojiPicker from './FloatingEmojiPicker'
import { addRecentEmoji, resetRecentEmojisCache } from '../utils/recentEmojis'

jest.mock('emoji-picker-react', () => {
  const ReactRuntime = jest.requireActual('react')

  return {
    __esModule: true,
    default: () => ReactRuntime.createElement('div', { 'data-testid': 'emoji-catalog' }),
  }
})

const renderPicker = (
  overrides: Partial<React.ComponentProps<typeof FloatingEmojiPicker>> = {}
) => {
  const triggerRef = React.createRef<HTMLDivElement>()

  const result = render(
    <>
      <div ref={triggerRef} data-testid="trigger" />
      <FloatingEmojiPicker
        emoji=""
        onEmojiSelected={jest.fn()}
        dropdownRef={React.createRef<HTMLDivElement>()}
        {...overrides}
        triggerRef={triggerRef}
      />
    </>
  )

  return result
}

describe('FloatingEmojiPicker', () => {
  beforeEach(() => {
    window.localStorage.clear()
    resetRecentEmojisCache()
  })

  it('hides the recently used section when there is no history', () => {
    renderPicker()

    expect(screen.queryByLabelText('Recently used emojis')).toBeNull()
  })

  it('shows recently used emojis above the catalog', () => {
    addRecentEmoji('🚀')
    addRecentEmoji('😀')

    renderPicker()

    const recentSection = screen.getByLabelText('Recently used emojis')

    expect(recentSection).toBeTruthy()
    expect(recentSection.textContent).toContain('Recently used')
    expect(screen.getByLabelText('Use 😀')).toBeTruthy()
    expect(screen.getByLabelText('Use 🚀')).toBeTruthy()
  })
})
