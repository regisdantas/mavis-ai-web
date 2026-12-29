export const SECTION_EXPANDED_MARKER = '[^]'
export const SECTION_COLLAPSED_MARKER = '[<]'

const SECTION_START_PATTERN = /^\s*\[(\^|<)\]\s*(.*)$/

const SECTION_END_PATTERN = /^\s*---\s*$/

const HEADING_PATTERN = /^(#{1,6})\s+(.*)$/

// Caret-style triangles read as expand/collapse and render the same everywhere.
export const SECTION_EXPANDED_ICON = '▾'
export const SECTION_COLLAPSED_ICON = '▸'

export type NoteSection = {
  lineIndex: number
  open: boolean
  label: string
  headingLevel: number
  endLineIndex: number
}

export const isSectionStartLine = (line: string): boolean => SECTION_START_PATTERN.test(line)

/**
 * Splits a section label into an optional `#` Markdown heading prefix (which
 * makes the label read as a title) and the remaining label text.
 */
const parseLabel = (label: string): Pick<NoteSection, 'label' | 'headingLevel'> => {
  const match = label.match(HEADING_PATTERN)
  const text = match === null ? label : match[2]

  // The label is inlined into the generated HTML, so angle brackets are dropped
  // to keep that markup well-formed. Inline Markdown stays available.
  return { label: text.replace(/[<>]/g, ''), headingLevel: match === null ? 0 : match[1].length }
}

/**
 * Sections start on a `[^]` (expanded) or `[<]` (collapsed) line that may carry
 * a label, and end right before the next `---` line. A section without a
 * closing `---` runs to the end of the note.
 */
export const parseNoteSections = (lines: string[]): NoteSection[] => {
  const sections: NoteSection[] = []

  lines.forEach((line, index) => {
    const match = line.match(SECTION_START_PATTERN)

    if (match === null) {
      return
    }

    let endLineIndex = lines.length - 1

    for (let cursor = index + 1; cursor < lines.length; cursor += 1) {
      if (SECTION_END_PATTERN.test(lines[cursor])) {
        endLineIndex = cursor - 1
        break
      }
    }

    sections.push({
      lineIndex: index,
      open: match[1] === '^',
      ...parseLabel(match[2]),
      endLineIndex,
    })
  })

  return sections
}

/**
 * Inline HTML header for a section: the expand/collapse icon followed by the
 * label. The header stays inline (a single run inside a Markdown paragraph) so
 * the label can still use inline Markdown like `**bold**` or `*italic*`.
 */
const buildSectionHeader = (section: NoteSection): string => {
  const state = section.open ? 'open' : 'closed'
  const icon = section.open ? SECTION_EXPANDED_ICON : SECTION_COLLAPSED_ICON
  const labelClass = section.headingLevel
    ? `note-section-label note-section-heading-${section.headingLevel}`
    : 'note-section-label'

  const toggle = `<span class="note-section-toggle" data-note-section="true" data-section-toggle="true" data-section-state="${state}" data-section-line="${section.lineIndex}" role="button" tabindex="0" aria-expanded="${section.open}">${icon}</span>`

  if (section.label === '') {
    return toggle
  }

  return `${toggle} <span class="${labelClass}">${section.label}</span>`
}

/**
 * Rewrites the note sections as raw HTML so the Markdown renderer draws the
 * toggle next to the (always visible) label and wraps the section body in a
 * container that can be collapsed. The label and body stay Markdown, which
 * `rehype-raw` parses back once the wrapper is inlined.
 */
export const renderNoteSections = (text: string): string => {
  const lines = text.split('\n')
  const sections = parseNoteSections(lines)

  if (sections.length === 0) {
    return text
  }

  const closures = new Map<number, number>()

  sections.forEach((section) => {
    closures.set(section.endLineIndex, (closures.get(section.endLineIndex) ?? 0) + 1)
  })

  const output: string[] = []

  const pushDivider = () => {
    if (output.length > 0 && output[output.length - 1] !== '') {
      output.push('')
    }
  }

  lines.forEach((line, index) => {
    const section = sections.find((candidate) => candidate.lineIndex === index)

    if (section) {
      pushDivider()
      output.push(buildSectionHeader(section))
      output.push('')
      output.push(
        `<div class="note-section-body" data-section-body="true" data-section-state="${
          section.open ? 'open' : 'closed'
        }" data-section-line="${section.lineIndex}">`
      )
      output.push('')
    } else {
      output.push(line)
    }

    const closingCount = closures.get(index) ?? 0

    if (closingCount > 0) {
      pushDivider()

      for (let count = 0; count < closingCount; count += 1) {
        output.push('</div>')
      }

      // Keep the closing tag its own HTML block so the `---` that ends the
      // section still renders as a normal horizontal rule.
      output.push('')
    }
  })

  return output.join('\n')
}

/**
 * Flips the `[^]`/`[<]` marker of the section that starts on `lineIndex`,
 * returning the original text when the line does not start a section. Only the
 * marker changes so the surrounding indentation and label stay untouched.
 */
export const toggleSectionAtLine = (text: string, lineIndex: number): string => {
  const lines = text.split('\n')
  const line = lines[lineIndex] ?? ''
  const match = line.match(SECTION_START_PATTERN)

  if (match === null) {
    return text
  }

  const nextMarker = match[1] === '^' ? SECTION_COLLAPSED_MARKER : SECTION_EXPANDED_MARKER
  const markerStart = line.lastIndexOf('[', line.length - match[2].length - 1)

  lines[lineIndex] =
    line.slice(0, markerStart) +
    nextMarker +
    line.slice(markerStart + SECTION_EXPANDED_MARKER.length)

  return lines.join('\n')
}

/**
 * Line of the note section that a rendered toggle belongs to, read from the
 * data attribute the section HTML carries.
 */
export const getSectionLineFromToggle = (toggle: Element | null | undefined): number | null => {
  const raw = toggle?.getAttribute('data-section-line')

  if (raw === null || raw === undefined) {
    return null
  }

  const lineIndex = Number(raw)

  return Number.isInteger(lineIndex) && lineIndex >= 0 ? lineIndex : null
}
