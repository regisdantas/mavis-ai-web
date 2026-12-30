import React from 'react'
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { Card } from './Card'
import { TemplateOption } from '../../utils/cardUtils'
import { toggleTaskAtLine } from '../../../../services/taskList'

jest.mock('react-markdown', () => {
  const ReactRuntime = jest.requireActual('react')

  type MockComponents = {
    table?: (props: { node: unknown; children: React.ReactNode }) => React.ReactNode
    li?: (props: Record<string, unknown>) => React.ReactNode
    input?: (props: Record<string, unknown>) => React.ReactNode
  }

  // Renders the task list remark-gfm would produce for the note text, with the
  // source offsets rehype adds to the rendered rows.
  const taskListPattern = /^\s*(?:[-*+]|\d+[.)])\s+\[([ xX])\]\s*(.*)$/gm

  const renderTaskFixture = (children: React.ReactNode, components?: MockComponents) => {
    if (typeof children !== 'string' || !components?.li || !components?.input) {
      return children
    }

    const items: React.ReactNode[] = []
    const renderItem = components.li
    const renderInput = components.input

    // Mirrors remark-gfm: each task row renders a checkbox followed by its
    // label, and the row carries the task-list-item class.
    children.replace(taskListPattern, (match, marker, label, offset: number) => {
      const row = globalThis.document.createElement('li')
      const checkboxNode = globalThis.document.createElement('input')

      row.appendChild(checkboxNode)

      items.push(
        renderItem({
          key: offset,
          node: row,
          className: 'task-list-item',
          children: [
            renderInput({
              key: 'checkbox',
              node: checkboxNode,
              type: 'checkbox',
              checked: marker.trim() !== '',
              disabled: true,
            }),
            ReactRuntime.createElement('span', { key: 'label' }, label),
          ],
        })
      )

      return match
    })

    return items.length > 0
      ? ReactRuntime.createElement('ul', { key: 'task-list' }, ...items)
      : children
  }

  return {
    __esModule: true,
    default: ({
      children,
      components,
    }: {
      children: React.ReactNode
      components?: MockComponents
    }) => {
      if (children === 'Markdown table fixture') {
        if (!components?.table) {
          return children
        }

        const headerCells = ['First', 'Second', 'Third', 'Fourth'].map((label) =>
          ReactRuntime.createElement('th', { key: label }, label)
        )

        return components.table({
          node: null,
          children: ReactRuntime.createElement(
            'tbody',
            null,
            ReactRuntime.createElement('tr', null, ...headerCells)
          ),
        })
      }

      if (typeof children === 'string' && children.includes('data-note-section')) {
        // Mirrors how rehype-raw inlines the section wrapper the note pipeline
        // emits, so the rendered toggles can be clicked like in the browser.
        return ReactRuntime.createElement('div', {
          dangerouslySetInnerHTML: { __html: children.replace(/\n/g, '<br/>') },
        })
      }

      return renderTaskFixture(children, components)
    },
  }
})
jest.mock('emoji-picker-react', () => {
  const ReactRuntime = jest.requireActual('react')

  return {
    __esModule: true,
    default: ({ onEmojiClick }: { onEmojiClick: (emojiData: { emoji: string }) => void }) =>
      ReactRuntime.createElement(
        'button',
        {
          type: 'button',
          'aria-label': 'Select brain emoji',
          onClick: () => onEmojiClick({ emoji: '🧠' }),
        },
        '🧠'
      ),
  }
})
jest.mock('rehype-raw', () => ({ __esModule: true, default: jest.fn() }))
jest.mock('remark-gfm', () => ({ __esModule: true, default: jest.fn() }))
jest.mock('remark-frontmatter', () => ({ __esModule: true, default: jest.fn() }))
jest.mock('remark-emoji', () => ({ __esModule: true, default: jest.fn() }))
jest.mock('remark-math', () => ({ __esModule: true, default: jest.fn() }))
jest.mock('rehype-katex', () => ({ __esModule: true, default: jest.fn() }))
jest.mock('remark-toc', () => ({ __esModule: true, default: jest.fn() }))
jest.mock('remark-breaks', () => ({ __esModule: true, default: jest.fn() }))

jest.mock('../../../../context/AuthContext', () => ({
  UserAuth: () => ({ user: null }),
}))

jest.mock('../../hooks/useLocationData', () => ({
  useLocationData: () => ({
    temperature: 20,
    weather: 'Sunny',
    location: { city: 'London', country: 'UK' },
  }),
}))

jest.mock('../../hooks/useTextareaCaret', () => ({
  useTextareaCaret: () => ({
    setCursorPosition: jest.fn(),
    findBestCursorPosition: () => 0,
  }),
}))

jest.mock('../../hooks/useNoteTags', () => ({
  useNoteTags: ({
    tags,
    onTagsChange,
  }: {
    tags: string[]
    onTagsChange: (tags: string[]) => void
  }) => ({
    showTagPicker: false,
    creatingTag: false,
    newTagName: '',
    setShowTagPicker: jest.fn(),
    setCreatingTag: jest.fn(),
    setNewTagName: jest.fn(),
    hasTag: (tag: string) => tags.includes(tag),
    toggleTag: (tag: string) => onTagsChange([...tags, tag]),
    createTag: jest.fn(),
  }),
}))

jest.mock('../../hooks/useCardClickOutside', () => ({
  useCardClickOutside: jest.fn(),
}))

const createNoteAssistant = () => ({
  aiLoading: false,
  assistantOpen: false,
  instruction: '',
  setInstruction: jest.fn(),
  apiKeyInput: '',
  setApiKeyInput: jest.fn(),
  requiresApiKey: false,
  changeApiKey: jest.fn(),
  error: '',
  openAssistant: jest.fn(async () => {}),
  closeAssistant: jest.fn(),
  clearInstruction: jest.fn(),
  submitInstruction: jest.fn(async () => {}),
})

const renderCard = (
  notesLocked: boolean,
  onChangeContent: (id: string, content: string) => Promise<void> = jest.fn(async () => {}),
  noteText = 'Original text',
  searchContent = '',
  fuzzySearchEnabled = false,
  templateOptions: TemplateOption[] = [],
  onChangeEmoji = jest.fn(async (_id: string, _emoji: string) => {}),
  onDuplicateNote = jest.fn(async (_id: string) => {}),
  onArchiveNote = jest.fn(async (_id: string) => {}),
  onDeleteNote = jest.fn(async (_id: string) => {}),
  onOpenNoteInChat = jest.fn((_id: string) => {})
) => {
  const content = JSON.stringify({
    title: 'Test note',
    text: noteText,
    tags: [],
    color: '#fff',
    locked: true,
  })

  const result = render(
    <Card
      id="note-1"
      number={1}
      date="2026-11-25"
      content={content}
      emoji=""
      searchContent={searchContent}
      fuzzySearchEnabled={fuzzySearchEnabled}
      notesLocked={notesLocked}
      onChangeContent={onChangeContent}
      onChangeEmoji={onChangeEmoji}
      onChangeDate={jest.fn()}
      onDuplicateNote={onDuplicateNote}
      onArchiveNote={onArchiveNote}
      onDeleteNote={onDeleteNote}
      tags={[]}
      selected={false}
      onToggleSelection={jest.fn()}
      templateOptions={templateOptions}
      noteAssistant={createNoteAssistant()}
      onEditorFocus={jest.fn()}
      onEditorBlur={jest.fn()}
      onOpenNoteInChat={onOpenNoteInChat}
    />
  )

  return { ...result, onChangeContent }
}

describe('Card global edit lock and draft autosave', () => {
  it('uses content-sized columns inside a scrollable table wrapper', () => {
    renderCard(true, undefined, 'Markdown table fixture')

    const table = screen.getByRole('table')
    const scrollWrapper = table.parentElement as HTMLElement
    const headerCell = table.querySelector('th') as HTMLElement

    expect(window.getComputedStyle(scrollWrapper).overflowX).toBe('auto')
    expect(window.getComputedStyle(table).tableLayout).toBe('auto')
    expect(window.getComputedStyle(headerCell).minWidth).toBe('8rem')
    expect(window.getComputedStyle(headerCell).overflowWrap).toBe('anywhere')
  })

  it('prevents horizontal scrolling in Markdown quotes and code blocks', () => {
    renderCard(true)
    const markdownContainer = screen.getByText('Original text')
    const quote = document.createElement('blockquote')
    const codeBlock = document.createElement('pre')

    markdownContainer.append(quote, codeBlock)

    expect(window.getComputedStyle(quote).overflowX).toBe('hidden')
    expect(window.getComputedStyle(quote).overflowWrap).toBe('anywhere')
    expect(window.getComputedStyle(codeBlock).overflowX).toBe('hidden')
    expect(window.getComputedStyle(codeBlock).whiteSpace).toBe('pre-wrap')
    expect(window.getComputedStyle(codeBlock).overflowWrap).toBe('anywhere')
  })

  it('keeps the note header sticky while scrolling its content', () => {
    const { container } = renderCard(true)
    const header = container.querySelector('header')

    expect(header).not.toBeNull()
    expect(window.getComputedStyle(header as HTMLElement).position).toBe('sticky')
    expect(window.getComputedStyle(header as HTMLElement).top).toBe('0px')
  })

  it('offers duplicate, archive, and delete actions in the options menu', () => {
    const onDuplicateNote = jest.fn(async (_id: string) => {})
    const onArchiveNote = jest.fn(async (_id: string) => {})
    const onDeleteNote = jest.fn(async (_id: string) => {})
    renderCard(
      false,
      undefined,
      'Original text',
      '',
      false,
      [],
      undefined,
      onDuplicateNote,
      onArchiveNote,
      onDeleteNote
    )

    expect(screen.queryByTitle('AI assistant')).toBeNull()
    expect(screen.queryByTitle('Undo last change')).toBeNull()
    expect(screen.queryByTitle('Archive note')).toBeNull()
    expect(screen.queryByTitle('Move to trash')).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: 'Options' }))

    expect(screen.getByRole('menu', { name: 'Options' })).toBeTruthy()
    expect(screen.getByRole('menuitem', { name: 'Color' })).toBeTruthy()
    const templateButton = screen.getByRole('menuitem', { name: 'Template' }) as HTMLButtonElement
    expect(templateButton.disabled).toBe(true)
    expect(window.getComputedStyle(templateButton).color).toBe('rgb(156, 163, 175)')
    expect(screen.getByRole('menuitem', { name: 'Duplicate' })).toBeTruthy()
    expect(screen.getByRole('menuitem', { name: 'Archive' })).toBeTruthy()

    fireEvent.click(screen.getByRole('menuitem', { name: 'Duplicate' }))
    expect(onDuplicateNote).toHaveBeenCalledWith('note-1')
    expect(screen.queryByRole('menu', { name: 'Options' })).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: 'Options' }))
    fireEvent.click(screen.getByRole('menuitem', { name: 'Archive' }))
    expect(onArchiveNote).toHaveBeenCalledWith('note-1')
    expect(screen.queryByRole('menu', { name: 'Options' })).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: 'Options' }))
    fireEvent.click(screen.getByRole('menuitem', { name: 'Delete' }))
    expect(onDeleteNote).toHaveBeenCalledWith('note-1')
  })

  it('opens the note in the chat panel from the options menu', () => {
    const onOpenNoteInChat = jest.fn((_id: string) => {})
    renderCard(
      false,
      undefined,
      'Original text',
      '',
      false,
      [],
      undefined,
      undefined,
      undefined,
      undefined,
      onOpenNoteInChat
    )

    fireEvent.click(screen.getByRole('button', { name: 'Options' }))
    fireEvent.click(screen.getByRole('menuitem', { name: 'Split horizontal' }))

    expect(onOpenNoteInChat).toHaveBeenCalledWith('note-1')
    expect(screen.queryByRole('menu', { name: 'Options' })).toBeNull()
  })

  it('places the favorite toggle immediately before note options', () => {
    renderCard(false)

    const favoriteButton = screen.getByTitle('Add favorite')
    const optionsButton = screen.getByRole('button', { name: 'Options' })

    expect(favoriteButton.parentElement).toBe(optionsButton.parentElement?.parentElement)
    expect(
      favoriteButton.compareDocumentPosition(optionsButton) & Node.DOCUMENT_POSITION_FOLLOWING
    ).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
  })

  it('opens the emoji picker and saves a selected note emoji', async () => {
    const onChangeEmoji = jest.fn(async (_id: string, _emoji: string) => {})
    renderCard(false, undefined, 'Original text', '', false, [], onChangeEmoji)

    fireEvent.click(screen.getByRole('button', { name: 'Choose note emoji' }))
    const emojiPicker = document.body.querySelector('[role="dialog"][aria-label="Emoji picker"]')
    expect(emojiPicker).not.toBeNull()
    expect(emojiPicker?.querySelector('input[aria-label="Search emojis"]')).not.toBeNull()
    const selectEmojiButton = emojiPicker?.querySelector<HTMLButtonElement>(
      'button[aria-label="Select brain emoji"]'
    )

    if (!selectEmojiButton) {
      throw new Error('Emoji option was not rendered.')
    }

    fireEvent.click(selectEmojiButton)

    await waitFor(() => {
      expect(onChangeEmoji).toHaveBeenCalledWith('note-1', '🧠')
    })
  })

  it('applies the template emoji to the note', () => {
    const onChangeEmoji = jest.fn(async (_id: string, _emoji: string) => {})
    renderCard(
      false,
      undefined,
      'Original text',
      '',
      false,
      [{ title: 'Brainstorm', text: 'Template text', emoji: '🧠' }],
      onChangeEmoji
    )

    fireEvent.click(screen.getByRole('button', { name: 'Options' }))
    fireEvent.click(screen.getByRole('menuitem', { name: 'Template' }))
    fireEvent.mouseDown(screen.getByText('Brainstorm'))

    expect(onChangeEmoji).toHaveBeenCalledWith('note-1', '🧠')
  })

  it.each(['Color', 'Template'])(
    'raises the note above its siblings while the %s picker is open',
    (pickerName) => {
      const templateOptions =
        pickerName === 'Template' ? [{ title: 'Example', text: 'Template text' }] : []
      const { container } = renderCard(
        false,
        undefined,
        'Original text',
        '',
        false,
        templateOptions
      )

      fireEvent.click(screen.getByRole('button', { name: 'Options' }))
      fireEvent.click(screen.getByRole('menuitem', { name: pickerName }))

      const cardContainer = container.querySelector('.ContentContainer')
        ?.parentElement as HTMLElement

      expect(window.getComputedStyle(cardContainer).position).toBe('relative')
      expect(window.getComputedStyle(cardContainer).zIndex).toBe('10')
    }
  )

  it('allows expanding and collapsing while notes are locked', () => {
    const content = JSON.stringify({
      title: 'Test note',
      text: 'Original text',
      tags: [],
      color: '#fff',
      collapsed: false,
    })
    const onChangeContent = jest.fn(async (_id: string, _content: string) => {})
    const props = {
      id: 'note-1',
      number: 1,
      date: '2026-11-25',
      content,
      searchContent: '',
      fuzzySearchEnabled: false,
      notesLocked: true,
      onChangeContent,
      onDuplicateNote: jest.fn(async () => {}),
      onArchiveNote: jest.fn(async () => {}),
      onDeleteNote: jest.fn(async () => {}),
      emoji: '',
      onChangeEmoji: jest.fn(async () => {}),
      onChangeDate: jest.fn(),
      tags: [],
      selected: false,
      onToggleSelection: jest.fn(),
      templateOptions: [],
      noteAssistant: createNoteAssistant(),
      onEditorFocus: jest.fn(),
      onEditorBlur: jest.fn(),
      onOpenNoteInChat: jest.fn(),
    }
    const { rerender } = render(<Card {...props} />)

    fireEvent.click(screen.getByTitle('Collapse note'))

    expect(onChangeContent).toHaveBeenLastCalledWith(
      'note-1',
      expect.stringContaining('"collapsed":true')
    )

    rerender(
      <Card
        {...props}
        content={JSON.stringify({
          ...JSON.parse(content),
          collapsed: true,
        })}
      />
    )

    fireEvent.click(screen.getByTitle('Expand note'))

    expect(onChangeContent).toHaveBeenLastCalledWith(
      'note-1',
      expect.stringContaining('"collapsed":false')
    )
  })

  it('uses the dashboard lock instead of legacy per-note lock metadata', () => {
    const { container, rerender } = renderCard(false)

    fireEvent.click(screen.getByText('Original text'))
    expect(container.querySelector('textarea')).not.toBeNull()

    rerender(
      <Card
        id="note-1"
        number={1}
        date="2026-11-25"
        content={JSON.stringify({
          title: 'Test note',
          text: 'Original text',
          tags: [],
          color: '#fff',
          locked: true,
        })}
        searchContent=""
        fuzzySearchEnabled={false}
        notesLocked
        onChangeContent={jest.fn(async () => {})}
        onDuplicateNote={jest.fn(async () => {})}
        onArchiveNote={jest.fn(async () => {})}
        onDeleteNote={jest.fn(async () => {})}
        emoji=""
        onChangeEmoji={jest.fn(async () => {})}
        onChangeDate={jest.fn()}
        tags={[]}
        selected={false}
        onToggleSelection={jest.fn()}
        templateOptions={[]}
        noteAssistant={createNoteAssistant()}
        onEditorFocus={jest.fn()}
        onEditorBlur={jest.fn()}
        onOpenNoteInChat={jest.fn()}
      />
    )

    expect(screen.queryByTitle('Lock note')).toBeNull()
    expect(screen.queryByTitle('Unlock note')).toBeNull()
  })

  it('saves edited text when the page becomes hidden', async () => {
    const originalVisibilityState = document.visibilityState
    const onChangeContent = jest.fn(async () => {})
    const { container } = renderCard(false, onChangeContent)

    try {
      fireEvent.click(screen.getByText('Original text'))
      const editor = container.querySelector('textarea')

      expect(editor).not.toBeNull()
      fireEvent.change(editor as HTMLTextAreaElement, { target: { value: 'Saved draft' } })
      Object.defineProperty(document, 'visibilityState', {
        configurable: true,
        value: 'hidden',
      })
      fireEvent(document, new Event('visibilitychange'))

      await waitFor(() => {
        expect(onChangeContent).toHaveBeenCalledWith(
          'note-1',
          expect.stringContaining('"text":"Saved draft"')
        )
      })
    } finally {
      Object.defineProperty(document, 'visibilityState', {
        configurable: true,
        value: originalVisibilityState,
      })
    }
  })

  it('preserves the editing caret when autosave expands a macro', async () => {
    jest.useFakeTimers()

    try {
      const { container } = renderCard(
        false,
        jest.fn(async () => {}),
        'start /date finish'
      )

      fireEvent.click(screen.getByText('start /date finish'))
      const editor = container.querySelector('textarea') as HTMLTextAreaElement
      editor.setSelectionRange(2, 2)

      await act(async () => {
        jest.advanceTimersByTime(500)
      })

      expect(editor.value).not.toContain('/date')
      expect(editor.selectionStart).toBe(2)
      expect(editor.selectionEnd).toBe(2)
    } finally {
      jest.useRealTimers()
    }
  })

  it('highlights matching text in note titles case-insensitively', () => {
    const { container } = renderCard(true, undefined, 'Original text', 'test')
    const highlightedTitle = container.querySelector('header mark')

    expect(highlightedTitle?.textContent).toBe('Test')
  })

  it('renders a clickable task checkbox that toggles the note text', () => {
    expect(toggleTaskAtLine('- [ ] Buy milk', 0)).toBe('- [x] Buy milk')
    expect(toggleTaskAtLine('- [x] Buy milk', 0)).toBe('- [ ] Buy milk')
    expect(toggleTaskAtLine('- Buy milk', 0)).toBe('- Buy milk')

    const onChangeContent = jest.fn(async () => {})

    renderCard(false, onChangeContent, '- [ ] Buy milk')

    const checkbox = screen.getByRole('checkbox') as HTMLInputElement
    const taskItem = checkbox.closest('li') as HTMLElement

    // Task rows hide the bullet they would otherwise show before the checkbox.
    expect(taskItem.getAttribute('data-task-item')).toBe('true')
    expect(window.getComputedStyle(taskItem).listStyle).toBe('none')

    fireEvent.click(checkbox)

    expect(onChangeContent).toHaveBeenCalledWith(
      'note-1',
      expect.stringContaining('"- [x] Buy milk"')
    )
  })

  it('toggles the clicked task among several with headings and plain lists', () => {
    const onChangeContent = jest.fn(async (_id: string, _content: string) => {})
    const noteText = [
      '# 👦 Pessoal',
      '',
      '- [ ] Finalizar cursos',
      '- [x] Definir diretrizes',
      '',
      '## Diário',
      '* Verificar tarefas',
      '',
      '- [ ] Estudar IA',
    ].join('\n')

    renderCard(false, onChangeContent, noteText)

    const checkboxes = screen.getAllByRole('checkbox') as HTMLInputElement[]

    // Second task (already checked) must uncheck, leaving the first untouched.
    fireEvent.click(checkboxes[1])

    const saved = JSON.parse(onChangeContent.mock.calls[0][1])

    expect(saved.text).toContain('- [ ] Definir diretrizes')
    expect(saved.text).toContain('- [ ] Finalizar cursos')
    expect(saved.text).toContain('# 👦 Pessoal')
    expect(saved.text).toContain('## Diário')
    expect(saved.text).toContain('- [ ] Estudar IA')
  })

  it('keeps task checkboxes read-only while notes are locked', () => {
    renderCard(
      true,
      jest.fn(async () => {}),
      '- [ ] Buy milk'
    )

    expect((screen.getByRole('checkbox') as HTMLInputElement).disabled).toBe(true)
  })

  it('renders a section toggle with its heading label and collapses it on click', () => {
    const onChangeContent = jest.fn(async () => {})
    const noteText = '[^] # Trabalho\nola, aqui o conteudo interno.\n---'

    renderCard(false, onChangeContent, noteText)

    const toggle = screen.getByText('▾') as HTMLElement
    const label = screen.getByText('Trabalho')

    expect(toggle.getAttribute('data-section-state')).toBe('open')
    expect(toggle.getAttribute('data-section-line')).toBe('0')
    expect(label.className).toContain('note-section-heading-1')

    fireEvent.click(toggle)

    expect(onChangeContent).toHaveBeenCalledWith(
      'note-1',
      expect.stringContaining('[>] # Trabalho')
    )
  })

  it('hides the body of a collapsed section', () => {
    renderCard(
      false,
      jest.fn(async () => {}),
      '[>] Trabalho\ncorpo interno\n---'
    )

    const styles = Array.from(document.querySelectorAll('style'))
      .map((style) => style.textContent ?? '')
      .join('\n')

    expect(screen.getByText('▸').getAttribute('data-section-state')).toBe('closed')
    // jsdom cannot evaluate the stylesheet rule for the body, so it is asserted
    // directly.
    expect(styles).toContain(".note-section-body[data-section-state='closed']{display:none;}")
  })

  it('keeps the section toggle read-only while notes are locked', () => {
    const onChangeContent = jest.fn(async () => {})

    renderCard(true, onChangeContent, '[^] Trabalho\ncorpo\n---')

    fireEvent.click(screen.getByText('▾'))

    expect(onChangeContent).not.toHaveBeenCalled()
  })

  it('shows an emoji bar while editing and inserts the picked emoji at the caret', () => {
    const { container } = renderCard(
      false,
      jest.fn(async () => {}),
      'Hello world'
    )

    expect(screen.queryByLabelText('Insert emoji')).toBeNull()

    fireEvent.click(screen.getByText('Hello world'))

    const editor = container.querySelector('textarea') as HTMLTextAreaElement

    expect(screen.getByLabelText('Insert emoji')).toBeTruthy()

    editor.setSelectionRange(5, 5)
    fireEvent.click(screen.getByLabelText('Insert emoji'))

    const catalogButton = screen.getByLabelText('Select brain emoji')

    expect(catalogButton).toBeTruthy()

    fireEvent.click(catalogButton)

    expect(editor.value).toBe('Hello🧠 world')
    expect(container.querySelector('textarea')).not.toBeNull()
    // Selecting an emoji closes the picker but keeps the note in edit mode.
    expect(screen.queryByLabelText('Select brain emoji')).toBeNull()
  })

  it('shows the AI assistant button in the editor bar only while editing', () => {
    const noteAssistant = createNoteAssistant()

    render(
      <Card
        id="note-1"
        number={1}
        date="2026-11-25"
        content={JSON.stringify({
          title: 'Test note',
          text: 'Hello world',
          tags: [],
          color: '#fff',
        })}
        emoji=""
        searchContent=""
        fuzzySearchEnabled={false}
        notesLocked={false}
        onChangeContent={jest.fn(async () => {})}
        onChangeEmoji={jest.fn(async () => {})}
        onChangeDate={jest.fn()}
        onDuplicateNote={jest.fn(async () => {})}
        onArchiveNote={jest.fn(async () => {})}
        onDeleteNote={jest.fn(async () => {})}
        tags={[]}
        selected={false}
        onToggleSelection={jest.fn()}
        templateOptions={[]}
        noteAssistant={noteAssistant}
        onEditorFocus={jest.fn()}
        onEditorBlur={jest.fn()}
        onOpenNoteInChat={jest.fn()}
      />
    )

    expect(screen.queryByLabelText('AI assistant')).toBeNull()

    fireEvent.click(screen.getByText('Hello world'))
    fireEvent.click(screen.getByLabelText('AI assistant'))

    expect(noteAssistant.openAssistant).toHaveBeenCalledTimes(1)
  })

  it('closes the emoji picker when clicking outside of it', () => {
    renderCard(
      false,
      jest.fn(async () => {}),
      'Hello world'
    )

    fireEvent.click(screen.getByText('Hello world'))
    fireEvent.click(screen.getByLabelText('Insert emoji'))

    expect(screen.getByLabelText('Select brain emoji')).toBeTruthy()

    fireEvent.pointerDown(document.body)

    expect(screen.queryByLabelText('Select brain emoji')).toBeNull()
  })

  it('does not duplicate the title when it re-renders while being edited', () => {
    const onChangeContent = jest.fn(async () => {})
    const { container, rerender } = render(
      <Card
        id="note-1"
        number={1}
        date="2026-11-25"
        content={JSON.stringify({ title: '', text: '', tags: [], color: '#fff' })}
        emoji=""
        searchContent=""
        fuzzySearchEnabled={false}
        notesLocked={false}
        onChangeContent={onChangeContent}
        onChangeEmoji={jest.fn(async () => {})}
        onChangeDate={jest.fn()}
        onDuplicateNote={jest.fn(async () => {})}
        onArchiveNote={jest.fn(async () => {})}
        onDeleteNote={jest.fn(async () => {})}
        tags={[]}
        selected={false}
        onToggleSelection={jest.fn()}
        templateOptions={[]}
        noteAssistant={createNoteAssistant()}
        onEditorFocus={jest.fn()}
        onEditorBlur={jest.fn()}
        onOpenNoteInChat={jest.fn()}
      />
    )

    const title = container.querySelector('[title="Note name"]') as HTMLElement

    // The user focuses the title and types directly into the contentEditable.
    fireEvent.focus(title)
    title.textContent = 'ToDo'

    // Autosave/AI re-renders the card while the committed title is still empty.
    rerender(
      <Card
        id="note-1"
        number={1}
        date="2026-11-25"
        content={JSON.stringify({ title: '', text: '', tags: [], color: '#fff' })}
        emoji=""
        searchContent=""
        fuzzySearchEnabled={false}
        notesLocked={false}
        onChangeContent={onChangeContent}
        onChangeEmoji={jest.fn(async () => {})}
        onChangeDate={jest.fn()}
        onDuplicateNote={jest.fn(async () => {})}
        onArchiveNote={jest.fn(async () => {})}
        onDeleteNote={jest.fn(async () => {})}
        tags={[]}
        selected={false}
        onToggleSelection={jest.fn()}
        templateOptions={[]}
        noteAssistant={createNoteAssistant()}
        onEditorFocus={jest.fn()}
        onEditorBlur={jest.fn()}
        onOpenNoteInChat={jest.fn()}
      />
    )

    expect(title.textContent).toBe('ToDo')

    // The committed title now arrives; the DOM must match it exactly.
    rerender(
      <Card
        id="note-1"
        number={1}
        date="2026-11-25"
        content={JSON.stringify({ title: 'ToDo', text: '', tags: [], color: '#fff' })}
        emoji=""
        searchContent=""
        fuzzySearchEnabled={false}
        notesLocked={false}
        onChangeContent={onChangeContent}
        onChangeEmoji={jest.fn(async () => {})}
        onChangeDate={jest.fn()}
        onDuplicateNote={jest.fn(async () => {})}
        onArchiveNote={jest.fn(async () => {})}
        onDeleteNote={jest.fn(async () => {})}
        tags={[]}
        selected={false}
        onToggleSelection={jest.fn()}
        templateOptions={[]}
        noteAssistant={createNoteAssistant()}
        onEditorFocus={jest.fn()}
        onEditorBlur={jest.fn()}
        onOpenNoteInChat={jest.fn()}
      />
    )

    fireEvent.blur(title)

    expect(title.textContent).toBe('ToDo')
  })
})

describe('Card harness session tag', () => {
  const renderTaggedCard = (tags: string[]) => {
    const content = JSON.stringify({
      title: 'Artifact',
      text: 'body',
      tags,
      color: '#fff',
    })

    return render(
      <Card
        id="note-1"
        number={1}
        date="2026-11-25"
        content={content}
        emoji=""
        searchContent=""
        fuzzySearchEnabled={false}
        notesLocked={false}
        onChangeContent={jest.fn(async () => {})}
        onChangeEmoji={jest.fn(async () => {})}
        onChangeDate={jest.fn()}
        onDuplicateNote={jest.fn(async () => {})}
        onArchiveNote={jest.fn(async () => {})}
        onDeleteNote={jest.fn(async () => {})}
        tags={[]}
        selected={false}
        onToggleSelection={jest.fn()}
        templateOptions={[]}
        noteAssistant={createNoteAssistant()}
        onEditorFocus={jest.fn()}
        onEditorBlur={jest.fn()}
        onOpenNoteInChat={jest.fn()}
      />
    )
  }

  it('shows the internal session tag on the note', () => {
    renderTaggedCard(['artifacts', 'AI-2f1c9b7a'])

    expect(screen.getByText('AI-2f1c9b7a')).toBeTruthy()
  })

  it('does not let the session tag be removed like a normal tag', () => {
    renderTaggedCard(['AI-2f1c9b7a'])

    const chip = screen.getByLabelText(/Harness session tag/i)

    expect(chip.hasAttribute('disabled')).toBe(true)
  })
})
