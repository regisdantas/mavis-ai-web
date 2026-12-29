const CHECKBOX_PATTERN = /^(\s*(?:[-*+]|\d+[.)])\s+)\[([ xX])\]/
const LIST_MARKER_PATTERN = /^(\s*(?:[-*+]|\d+[.)])\s+)(?=\[[ xX]\])/

type ParsedTaskLines = {
  lines: string[]
  taskLineIndexes: number[]
}

/**
 * Splits the note text into lines and records the line indexes that hold a task
 * item, which is the order the rendered checkboxes follow.
 */
const parseTaskLines = (text: string): ParsedTaskLines => {
  const lines = text.split('\n')
  const taskLineIndexes: number[] = []

  lines.forEach((line, index) => {
    if (CHECKBOX_PATTERN.test(line)) {
      taskLineIndexes.push(index)
    }
  })

  return { lines, taskLineIndexes }
}

/**
 * Note line of the task item that a rendered checkbox toggles. The rendered
 * order of the checkboxes matches the order of the task lines, so the checkbox
 * position maps to the nth task line without relying on the source offsets
 * (some remark plugins rewrite text nodes and drop them).
 */
export const getTaskLineIndex = (text: string, checkboxIndex: number): number | null => {
  if (!Number.isInteger(checkboxIndex) || checkboxIndex < 0) {
    return null
  }

  const { taskLineIndexes } = parseTaskLines(text)

  return taskLineIndexes[checkboxIndex] ?? null
}

/**
 * Position of a rendered checkbox among every checkbox the note draws.
 */
export const getTaskCheckboxIndex = (checkbox: Element | null | undefined): number | null => {
  const container = checkbox?.closest?.('[data-note-content]')

  if (!container) {
    return null
  }

  const checkboxes = Array.from(container.querySelectorAll('input[type="checkbox"]'))
  const index = checkboxes.indexOf(checkbox as Element)

  return index === -1 ? null : index
}

/**
 * Flips the state of the task checkbox on `lineIndex`, returning the original
 * text when the line does not hold a task item.
 */
export const toggleTaskAtLine = (text: string, lineIndex: number): string => {
  const lines = text.split('\n')
  const line = lines[lineIndex] ?? ''
  const match = line.match(CHECKBOX_PATTERN)

  if (match === null) {
    return text
  }

  const nextMarker = match[2].trim() === '' ? 'x' : ' '
  const markerStart = match[1].length

  lines[lineIndex] = line.slice(0, markerStart) + `[${nextMarker}]` + line.slice(markerStart + 3)

  return lines.join('\n')
}

/**
 * Flips the state of the task item that a rendered checkbox toggles.
 */
export const toggleTaskAtIndex = (text: string, checkboxIndex: number): string => {
  const lineIndex = getTaskLineIndex(text, checkboxIndex)

  return lineIndex === null ? text : toggleTaskAtLine(text, lineIndex)
}

/**
 * Text of the first line of a rendered element, as it appears in the note
 * source. Used to recognize structures (like task items) that render nested
 * elements before the text they start with.
 */
export const firstLineText = (element: Element | null | undefined): string => {
  if (!element) {
    return ''
  }

  const text = element.textContent ?? ''
  const lineEnd = text.search(/\r?\n/)

  return lineEnd === -1 ? text : text.slice(0, lineEnd)
}

/**
 * Text that starts a task item (`[ ]`/`[x]` right after the list marker),
 * where the bullet itself is redundant next to the checkbox.
 */
export const startsWithTaskItem = (text: string): boolean => LIST_MARKER_PATTERN.test(text)
