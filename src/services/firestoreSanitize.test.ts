import { withoutUndefined } from './firestoreSanitize'

const findUndefinedPaths = (value: unknown, path = ''): string[] => {
  if (value === undefined) {
    return [path || '(root)']
  }

  if (Array.isArray(value)) {
    return value.flatMap((item, index) => findUndefinedPaths(item, `${path}[${index}]`))
  }

  if (value !== null && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, entryValue]) =>
      findUndefinedPaths(entryValue, path ? `${path}.${key}` : key)
    )
  }

  return []
}

describe('withoutUndefined', () => {
  it('drops undefined fields and keeps falsey values that Firestore accepts', () => {
    const sanitized = withoutUndefined({
      status: 'paused',
      enabled: false,
      goal: '',
      question: undefined,
      tasks: [],
      checkpoints: undefined,
      nested: { keep: 0, drop: undefined },
    })

    expect(sanitized).toEqual({
      status: 'paused',
      enabled: false,
      goal: '',
      tasks: [],
      nested: { keep: 0 },
    })
  })

  it('reaches into arrays and nested harness session shapes', () => {
    const sanitized = withoutUndefined({
      harness: {
        status: 'error',
        question: undefined,
        tasks: [
          { title: 'T', status: 'done', steps: [{ title: 'S', status: 'done', note: undefined }] },
        ],
      },
      messages: [{ id: 'm1', content: 'hi', harnessDetails: undefined }],
    })

    expect(findUndefinedPaths(sanitized)).toEqual([])
    expect(sanitized.harness.tasks[0].steps[0].title).toBe('S')
  })

  it('leaves primitives and null untouched', () => {
    expect(withoutUndefined('text')).toBe('text')
    expect(withoutUndefined(null)).toBeNull()
    expect(withoutUndefined(0)).toBe(0)
  })
})
