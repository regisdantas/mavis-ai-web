import {
  firstLineText,
  getTaskCheckboxIndex,
  getTaskLineIndex,
  startsWithTaskItem,
  toggleTaskAtIndex,
  toggleTaskAtLine,
} from './taskList'

describe('task list toggling', () => {
  it('checks an unchecked task line', () => {
    expect(toggleTaskAtLine('- [ ] buy milk', 0)).toBe('- [x] buy milk')
  })

  it('unchecks a checked task line, whatever the marker case', () => {
    expect(toggleTaskAtLine('* [x] buy milk', 0)).toBe('* [ ] buy milk')
    expect(toggleTaskAtLine('1. [X] buy milk', 0)).toBe('1. [ ] buy milk')
  })

  it('keeps the surrounding text and line breaks untouched', () => {
    const text = '# List\n\n  - [ ] task with  spaces\n- regular item\n\nDone'

    expect(toggleTaskAtLine(text, 2)).toBe(
      '# List\n\n  - [x] task with  spaces\n- regular item\n\nDone'
    )
  })

  it('ignores lines that are not task items', () => {
    const text = '- [ ] first\n- second'

    expect(toggleTaskAtLine(text, 1)).toBe(text)
    expect(toggleTaskAtLine(text, 9)).toBe(text)
  })

  it('maps a checkbox index to its task line', () => {
    const text = [
      '# 👦 Pessoal',
      '',
      '- [ ] Finalizar cursos',
      '- [x] Definir diretrizes',
      '',
      '* Item comum',
      '- [ ] Estudar IA',
    ].join('\n')

    expect(getTaskLineIndex(text, 0)).toBe(2)
    expect(getTaskLineIndex(text, 1)).toBe(3)
    expect(getTaskLineIndex(text, 2)).toBe(6)
    expect(getTaskLineIndex(text, 3)).toBeNull()
    expect(getTaskLineIndex(text, -1)).toBeNull()
  })

  it('toggles the note task that a checkbox index points at', () => {
    const text = '- [ ] first\n- [x] second\n\n- [ ] third'

    expect(toggleTaskAtIndex(text, 0)).toBe('- [x] first\n- [x] second\n\n- [ ] third')
    expect(toggleTaskAtIndex(text, 1)).toBe('- [ ] first\n- [ ] second\n\n- [ ] third')
    expect(toggleTaskAtIndex(text, 2)).toBe('- [ ] first\n- [x] second\n\n- [x] third')
    expect(toggleTaskAtIndex(text, 7)).toBe(text)
  })

  it('toggles task items regardless of surrounding headings and lists', () => {
    const text = '# 👦 Pessoal\n\n- [ ] Finalizar cursos do Peter\n\n# 💼 Trabalho'

    expect(toggleTaskAtIndex(text, 0)).toBe(
      '# 👦 Pessoal\n\n- [x] Finalizar cursos do Peter\n\n# 💼 Trabalho'
    )
  })

  it('locates a checkbox among the ones the note renders', () => {
    const container = document.createElement('div')

    container.setAttribute('data-note-content', 'true')
    container.innerHTML =
      '<ul>' +
      '<li><input type="checkbox"><span>first</span></li>' +
      '<li><input type="checkbox" checked><span>second</span></li>' +
      '<li><input type="checkbox"><span>third</span></li>' +
      '</ul>'

    const checkboxes = container.querySelectorAll('input')

    expect(getTaskCheckboxIndex(checkboxes[0])).toBe(0)
    expect(getTaskCheckboxIndex(checkboxes[1])).toBe(1)
    expect(getTaskCheckboxIndex(checkboxes[2])).toBe(2)
    expect(getTaskCheckboxIndex(document.createElement('input'))).toBeNull()
    expect(getTaskCheckboxIndex(null)).toBeNull()
  })

  it('detects task items and reads the first source line of an element', () => {
    expect(startsWithTaskItem('- [ ] item')).toBe(true)
    expect(startsWithTaskItem('- item')).toBe(false)

    const container = document.createElement('div')

    container.innerHTML = '<li>task<em>title</em></li>'

    expect(firstLineText(container.firstElementChild)).toBe('tasktitle')
  })
})
