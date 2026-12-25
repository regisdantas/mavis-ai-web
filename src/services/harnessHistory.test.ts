import { trimHistory } from './harnessEngine'

describe('trimHistory', () => {
  it('leaves a small history untouched', () => {
    const history = 'call a\nresult a\n\ncall b\nresult b'

    expect(trimHistory(history)).toBe(history)
  })

  it('keeps the most recent entries when the history is too long', () => {
    const entries = Array.from({ length: 20 }, (_, index) => `entry ${index} ${'x'.repeat(500)}`)
    const history = entries.join('\n\n')

    const trimmed = trimHistory(history, 3000)

    expect(trimmed).toContain('entry 19')
    expect(trimmed).not.toContain('entry 0 ')
    expect(trimmed.startsWith('(earlier activity omitted)')).toBe(true)
  })

  it('never drops the newest entry even if it alone exceeds the budget', () => {
    const history = `old\n\n${'y'.repeat(5000)}`

    expect(trimHistory(history, 100)).toContain('y'.repeat(5000))
  })

  it('stays near the limit for a long history', () => {
    const history = Array.from({ length: 40 }, () => 'z'.repeat(400)).join('\n\n')

    expect(trimHistory(history, 2000).length).toBeLessThan(2600)
  })
})
