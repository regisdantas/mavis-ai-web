import {
  getSectionLineFromToggle,
  isSectionStartLine,
  parseNoteSections,
  renderNoteSections,
  toggleSectionAtLine,
} from './noteSections'

describe('note sections', () => {
  it('recognizes expanded and collapsed section start lines', () => {
    expect(isSectionStartLine('[^] Trabalho')).toBe(true)
    expect(isSectionStartLine('[>] Trabalho')).toBe(true)
    expect(isSectionStartLine('  [^]   Recuado')).toBe(true)
    expect(isSectionStartLine('[x] tarefa')).toBe(false)
    expect(isSectionStartLine('[<] Trabalho')).toBe(false)
    expect(isSectionStartLine('texto [^]')).toBe(false)
  })

  it('maps each section to the line before the next divider', () => {
    const lines = ['[^] Um', 'corpo', '---', 'texto', '[>] Dois', 'corpo 2', '---']

    expect(parseNoteSections(lines)).toEqual([
      { lineIndex: 0, open: true, label: 'Um', headingLevel: 0, endLineIndex: 1 },
      { lineIndex: 4, open: false, label: 'Dois', headingLevel: 0, endLineIndex: 5 },
    ])
  })

  it('reads a Markdown heading prefix on the label as a title level', () => {
    expect(parseNoteSections(['[^] # Trabalho', 'corpo'])).toEqual([
      { lineIndex: 0, open: true, label: 'Trabalho', headingLevel: 1, endLineIndex: 1 },
    ])
    expect(parseNoteSections(['[>] ### Estudos', 'corpo'])).toEqual([
      { lineIndex: 0, open: false, label: 'Estudos', headingLevel: 3, endLineIndex: 1 },
    ])
  })

  it('extends a section to the end of the note when there is no divider', () => {
    expect(parseNoteSections(['[^] Sem fim', 'corpo', 'mais'])).toEqual([
      { lineIndex: 0, open: true, label: 'Sem fim', headingLevel: 0, endLineIndex: 2 },
    ])
  })

  it('renders an icon toggle next to the always-visible label', () => {
    const rendered = renderNoteSections('[^] # Trabalho\nola, aqui o conteudo interno.\n---\nfora')

    expect(rendered).toContain('data-section-state="open"')
    expect(rendered).toContain('data-section-toggle="true"')
    expect(rendered).toContain('>▾</span>')
    expect(rendered).toContain(
      '<span class="note-section-label note-section-heading-1">Trabalho</span>'
    )
  })

  it('wraps the body in a container that carries the section state', () => {
    const rendered = renderNoteSections('[^] Trabalho\nola, aqui o conteudo interno.\n---\nfora')

    expect(rendered).toContain(
      '<div class="note-section-body" data-section-body="true" data-section-state="open"'
    )
    expect(rendered.indexOf('ola, aqui o conteudo interno.')).toBeLessThan(
      rendered.indexOf('</div>')
    )
  })

  it('renders the collapsed icon and keeps the divider as a horizontal rule source', () => {
    const rendered = renderNoteSections('[>] Meu Projeto\ncorpo\n---')

    expect(rendered).toContain('data-section-state="closed"')
    expect(rendered).toContain('aria-expanded="false"')
    expect(rendered).toContain('>▸</span>')
    // The `---` keeps its own block, so it still renders as <hr>.
    expect(rendered).toContain('</div>\n\n---')
  })

  it('leaves notes without sections untouched', () => {
    const text = '# Titulo\n\n- [ ] tarefa'

    expect(renderNoteSections(text)).toBe(text)
  })

  it('drops angle brackets from the label so it cannot break the wrapper', () => {
    expect(parseNoteSections(['[^] a</span> b', 'corpo'])[0].label).toBe('a/span b')
  })

  it('flips an expanded marker to collapsed keeping indentation and label', () => {
    const text = '[^] Trabalho\ncorpo\n---'

    expect(toggleSectionAtLine(text, 0)).toBe('[>] Trabalho\ncorpo\n---')
    expect(toggleSectionAtLine('  [>]  Recuado\ncorpo', 0)).toBe('  [^]  Recuado\ncorpo')
  })

  it('ignores lines that do not start a section', () => {
    const text = '[^] Trabalho\ncorpo\n---'

    expect(toggleSectionAtLine(text, 1)).toBe(text)
    expect(toggleSectionAtLine(text, 9)).toBe(text)
  })

  it('reads the section line recorded on a rendered toggle', () => {
    const toggle = globalThis.document.createElement('span')

    toggle.setAttribute('data-section-line', '4')

    expect(getSectionLineFromToggle(toggle)).toBe(4)
    expect(getSectionLineFromToggle(null)).toBeNull()
    expect(getSectionLineFromToggle(globalThis.document.createElement('span'))).toBeNull()
  })
})
