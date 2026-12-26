import {
  EXPLORER_WIDTH_KEY,
  NOTES_SHARE_KEY,
  clamp,
  readStoredNumber,
  writeStoredNumber,
} from './panelLayout'

describe('panelLayout', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('clamps values into the allowed range', () => {
    expect(clamp(5, 10, 20)).toBe(10)
    expect(clamp(15, 10, 20)).toBe(15)
    expect(clamp(25, 10, 20)).toBe(20)
  })

  it('falls back when nothing is stored', () => {
    expect(readStoredNumber(EXPLORER_WIDTH_KEY, 200, 180, 360)).toBe(200)
  })

  it('clamps and restores persisted panel sizes', () => {
    writeStoredNumber(NOTES_SHARE_KEY, 0.4)

    expect(readStoredNumber(NOTES_SHARE_KEY, 0.6, 0.28, 0.72)).toBe(0.4)

    writeStoredNumber(EXPLORER_WIDTH_KEY, 900)

    expect(readStoredNumber(EXPLORER_WIDTH_KEY, 200, 180, 360)).toBe(360)
  })

  it('falls back when the stored value is not a number', () => {
    window.localStorage.setItem(EXPLORER_WIDTH_KEY, 'wide')

    expect(readStoredNumber(EXPLORER_WIDTH_KEY, 200, 180, 360)).toBe(200)
  })
})
