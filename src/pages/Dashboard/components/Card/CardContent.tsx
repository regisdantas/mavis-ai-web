import React from 'react'
import styled from 'styled-components'
import ReactMarkdown from 'react-markdown'
import rehypeRaw from 'rehype-raw'
import remarkGfm from 'remark-gfm'
import remarkFrontmatter from 'remark-frontmatter'
import remarkEmoji from 'remark-emoji'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import remarkToc from 'remark-toc'
import remarkBreaks from 'remark-breaks'
import stringWidth from 'string-width'
import { FiSmile, FiCpu } from 'react-icons/fi'
import FloatingEmojiPicker from '../FloatingEmojiPicker'
import FloatingNoteAIPrompt from '../FloatingNoteAIPrompt'
import { NoteAIControls } from '../../hooks/useNoteAI'
import { getSourceOffsetFromClick, rehypeAddSourceOffsets } from './markdownSourcePosition'
import { rehypeSearchHighlight } from './searchHighlight'
import { SearchMatch } from '../SearchHighlight'
import { getTaskCheckboxIndex } from '../../../../services/taskList'
import { getSectionLineFromToggle, renderNoteSections } from '../../../../services/noteSections'

interface ButtonCommandProps {
  label: string
  expression: string
  onExecute: (expression: string) => void
  disabled: boolean
}

const ButtonCommand: React.FC<ButtonCommandProps> = ({
  label,
  expression,
  onExecute,
  disabled,
}) => (
  <button className="markdownButton" disabled={disabled} onClick={() => onExecute(expression)}>
    {label}
  </button>
)

interface CardContentProps {
  darkMode: boolean
  value: string
  searchContent: string
  fuzzySearchEnabled: boolean
  readOnly: boolean
  editing: boolean
  noteAssistant: NoteAIControls
  onEditorFocus: (textarea: HTMLTextAreaElement) => void
  onEditorBlur: (textarea: HTMLTextAreaElement) => void
  textareaRef: React.RefObject<HTMLTextAreaElement>
  markdownRef: React.RefObject<HTMLDivElement>

  setValue: (value: string) => void
  setEditing: (value: boolean) => void

  onSave: () => void
  onMarkdownClick: (clickedText: string, sourceOffset: number | null) => void
  onToggleTask?: (checkboxIndex: number) => void
  onToggleSection?: (lineIndex: number) => void

  processMarkdown: (text: string) => string
  onExecuteExpression: (expression: string) => void
}

const CardContent: React.FC<CardContentProps> = ({
  darkMode,
  value,
  searchContent,
  fuzzySearchEnabled,
  readOnly,
  editing,
  noteAssistant,
  onEditorFocus,
  onEditorBlur,
  textareaRef,
  markdownRef,
  setValue,
  setEditing,
  onSave,
  onMarkdownClick,
  onToggleTask,
  onToggleSection,
  processMarkdown,
  onExecuteExpression,
}) => {
  const [emojiPickerOpen, setEmojiPickerOpen] = React.useState(false)
  const emojiTriggerRef = React.useRef<HTMLDivElement>(null)
  const emojiDropdownRef = React.useRef<HTMLDivElement>(null)
  const emojiPickerOpenRef = React.useRef(false)
  const caretRef = React.useRef<{ start: number; end: number } | null>(null)
  const exitEditingRef = React.useRef<() => void>(() => {})
  const assistantButtonRef = React.useRef<HTMLButtonElement>(null)
  const assistantPromptRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    emojiPickerOpenRef.current = emojiPickerOpen
  }, [emojiPickerOpen])

  React.useEffect(() => {
    exitEditingRef.current = () => {
      onSave()
      setEditing(false)
    }
  }, [onSave, setEditing])

  React.useEffect(() => {
    if (!noteAssistant.assistantOpen) {
      return
    }

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target

      if (
        !(target instanceof Node) ||
        (!assistantButtonRef.current?.contains(target) &&
          !assistantPromptRef.current?.contains(target))
      ) {
        noteAssistant.closeAssistant()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)

    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [noteAssistant])

  const setEmojiPicker = (open: boolean) => {
    emojiPickerOpenRef.current = open
    setEmojiPickerOpen(open)
  }

  React.useEffect(() => {
    if (!editing || !emojiPickerOpen) {
      return
    }

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target

      if (!(target instanceof Node)) {
        return
      }

      // Keep the editor (and the picker) open while interacting with either.
      if (
        emojiTriggerRef.current?.contains(target) ||
        emojiDropdownRef.current?.contains(target) ||
        textareaRef.current?.contains(target)
      ) {
        return
      }

      // Clicking away closes the picker and ends editing, matching the normal
      // "click outside the note" behavior while the emoji menu was open.
      setEmojiPicker(false)
      exitEditingRef.current()
    }

    document.addEventListener('pointerdown', handlePointerDown)

    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [editing, emojiPickerOpen, textareaRef])

  const openEmojiPicker = () => {
    const textarea = textareaRef.current

    if (textarea) {
      const start = textarea.selectionStart ?? textarea.value.length
      const end = textarea.selectionEnd ?? start

      caretRef.current = { start, end }
    }

    setEmojiPicker(true)
  }

  const insertEmoji = (selectedEmoji: string) => {
    setEmojiPicker(false)

    if (!selectedEmoji) {
      return
    }

    const textarea = textareaRef.current
    const current = textarea?.value ?? value ?? ''
    const caret = caretRef.current ?? { start: current.length, end: current.length }
    const start = Math.min(caret.start, current.length)
    const end = Math.min(Math.max(caret.end, start), current.length)
    const nextValue = current.slice(0, start) + selectedEmoji + current.slice(end)
    const nextCaret = start + selectedEmoji.length

    caretRef.current = { start: nextCaret, end: nextCaret }
    setValue(nextValue)

    if (textarea) {
      textarea.style.height = 'auto'
      textarea.style.height = `${textarea.scrollHeight}px`
    }

    window.requestAnimationFrame(() => {
      const element = textareaRef.current

      if (element) {
        element.focus()
        element.setSelectionRange(nextCaret, nextCaret)
      }
    })
  }

  const handleTaskCheckboxChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    checkboxIndex: number
  ) => {
    event.stopPropagation()
    onToggleTask?.(checkboxIndex)
  }

  const handleSectionToggle = (event: React.SyntheticEvent, toggle: Element) => {
    event.stopPropagation()

    if (readOnly) {
      return
    }

    const lineIndex = getSectionLineFromToggle(toggle)

    if (lineIndex === null) {
      return
    }

    onToggleSection?.(lineIndex)
  }

  if (editing) {
    return (
      <EditorShell>
        <EditorToolbar role="toolbar" aria-label="Note editor tools">
          <EditorEmojiAnchor ref={emojiTriggerRef}>
            <EditorToolButton
              type="button"
              data-keepeditor="true"
              title="Insert emoji"
              aria-label="Insert emoji"
              aria-haspopup="dialog"
              aria-expanded={emojiPickerOpen}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => (emojiPickerOpen ? setEmojiPicker(false) : openEmojiPicker())}
            >
              <FiSmile />
            </EditorToolButton>
            {emojiPickerOpen && (
              <FloatingEmojiPicker
                emoji=""
                onEmojiSelected={insertEmoji}
                triggerRef={emojiTriggerRef}
                dropdownRef={emojiDropdownRef}
              />
            )}
          </EditorEmojiAnchor>
          <EditorToolButton
            ref={assistantButtonRef}
            type="button"
            data-keepeditor="true"
            title="AI assistant"
            aria-label="AI assistant"
            aria-haspopup="dialog"
            aria-expanded={noteAssistant.assistantOpen}
            disabled={readOnly}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => {
              if (noteAssistant.assistantOpen) {
                noteAssistant.closeAssistant()
              } else {
                void noteAssistant.openAssistant()
              }
            }}
          >
            <FiCpu />
          </EditorToolButton>
        </EditorToolbar>
        <Editor
          $darkMode={darkMode}
          ref={textareaRef}
          readOnly={readOnly}
          placeholder={`* ❓ What do you have for today?

<markdown editor>`}
          autoFocus
          value={value || ''}
          onFocus={(e) => {
            const el = e.currentTarget
            el.style.height = 'auto'
            el.style.height = `${el.scrollHeight}px`
            onEditorFocus(el)
          }}
          onChange={(e) => {
            const el = e.currentTarget
            el.style.height = `${el.scrollHeight}px`

            setValue(e.target.value)
          }}
          onBlur={(e) => {
            const related = e.relatedTarget as HTMLElement | null

            if (emojiPickerOpenRef.current || related?.dataset?.keepeditor === 'true') {
              onSave()
              return
            }

            onEditorBlur(e.currentTarget)
            onSave()
            setEditing(false)
          }}
        />
        {noteAssistant.assistantOpen && (
          <FloatingNoteAIPrompt
            instruction={noteAssistant.instruction}
            setInstruction={noteAssistant.setInstruction}
            apiKeyInput={noteAssistant.apiKeyInput}
            setApiKeyInput={noteAssistant.setApiKeyInput}
            requiresApiKey={noteAssistant.requiresApiKey}
            onChangeApiKey={noteAssistant.changeApiKey}
            error={noteAssistant.error}
            loading={noteAssistant.aiLoading}
            onClear={noteAssistant.clearInstruction}
            onSend={() => void noteAssistant.submitInstruction()}
            onClose={noteAssistant.closeAssistant}
            dropdownRef={assistantPromptRef}
          />
        )}
      </EditorShell>
    )
  }

  const renderedMarkdown = renderNoteSections(
    processMarkdown(value || '* ❓ What do you have for today?')
  )

  return (
    <MarkdownContainer
      $darkMode={darkMode}
      ref={markdownRef}
      data-note-content="true"
      onClick={(event) => {
        const target = event.target as HTMLElement

        const sectionToggle = target.closest('[data-section-toggle]')

        if (sectionToggle) {
          handleSectionToggle(event, sectionToggle)
          return
        }

        if (target.closest('input[type="checkbox"]')) {
          return
        }

        if (readOnly) {
          return
        }

        if (target.closest('button')) {
          return
        }

        const sourceOffset =
          renderedMarkdown === value
            ? getSourceOffsetFromClick(event.currentTarget, event.clientX, event.clientY)
            : null

        onMarkdownClick(target.innerText || target.textContent || '', sourceOffset)
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Enter' && event.key !== ' ') {
          return
        }

        const target = event.target as HTMLElement
        const sectionToggle = target.closest('[data-section-toggle]')

        if (sectionToggle) {
          event.preventDefault()
          handleSectionToggle(event, sectionToggle)
        }
      }}
    >
      <ReactMarkdown
        rehypePlugins={[
          rehypeRaw,
          [rehypeSearchHighlight, searchContent, fuzzySearchEnabled],
          rehypeAddSourceOffsets,
        ]}
        components={{
          mark({ node: _node, children }) {
            return <SearchMatch>{children}</SearchMatch>
          },
          button(props) {
            const expression = decodeURIComponent(
              String((props.node as any)?.properties?.dataExpression ?? '')
            )

            return (
              <ButtonCommand
                label={String(props.children)}
                expression={expression}
                onExecute={onExecuteExpression}
                disabled={readOnly}
              />
            )
          },
          table({ node: _node, children, ...props }) {
            return (
              <MarkdownScrollWrapper>
                <table {...props}>{children}</table>
              </MarkdownScrollWrapper>
            )
          },
          img({ node: _node, ...props }) {
            return (
              <MarkdownInlineScrollWrapper>
                <img {...props} alt={props.alt || ''} />
              </MarkdownInlineScrollWrapper>
            )
          },
          input({ node: _node, ...props }) {
            if (props.type !== 'checkbox') {
              return <input {...props} />
            }

            // The rendered checkbox mirrors the note text, so its checked state
            // must follow the markdown the renderer received (the default
            // checked state provided by remark-gfm).
            const checked = Boolean(props.checked)

            return (
              <input
                {...props}
                checked={checked}
                disabled={readOnly}
                onClick={(event) => event.stopPropagation()}
                onChange={(event) => {
                  const target = event.target as HTMLElement
                  const checkboxIndex = getTaskCheckboxIndex(target)

                  if (checkboxIndex === null) {
                    return
                  }

                  handleTaskCheckboxChange(event, checkboxIndex)
                }}
              />
            )
          },
          li(rawProps) {
            const { node: _node, children, ...props } = rawProps as any
            const isTaskItem = props.className
              ? String(props.className).includes('task-list-item')
              : false

            return (
              <li {...props} data-task-item={isTaskItem ? 'true' : undefined}>
                {children}
              </li>
            )
          },
        }}
        remarkPlugins={[
          [
            remarkEmoji,
            {
              padSpaceAfter: false,
              emoticon: true,
            },
          ],
          [remarkToc, { tight: true, ordered: true }],
          [remarkGfm, { stringLength: stringWidth }],
          remarkMath,
          rehypeKatex,
          remarkBreaks,
          remarkFrontmatter,
        ]}
      >
        {renderedMarkdown}
      </ReactMarkdown>
    </MarkdownContainer>
  )
}

export default CardContent

const MarkdownContainer = styled.div<{ $darkMode: boolean }>`
  && {
    width: 100%;
    max-width: 100%;
    min-width: 0;
    margin-left: 0;
    overflow-x: hidden;
  }

  padding: 20px;
  margin: 0;
  color: ${({ $darkMode }) => ($darkMode ? '#fff' : '#000')};
  font: 13px 'Myriad Pro', 'Lucida Grande', Lucida, Verdana, sans-serif;

  a:link {
    color: var(--mavis-markdown-link);
    text-decoration: none;
  }

  a:visited {
    color: var(--mavis-markdown-visited);
    text-decoration: none;
  }

  a:hover {
    color: var(--mavis-markdown-hover);
    text-decoration: underline;
  }

  a:active {
    color: var(--mavis-markdown-hover);
    text-decoration: underline;
  }

  blockquote {
    max-width: 100%;
    overflow-x: hidden;
    overflow-wrap: anywhere;
    word-break: break-word;
  }

  * html code {
    font-size: 100%;
  }

  * html pre {
    font-size: 101%;
  }

  pre,
  code {
    font-size: 14px;
    font-family: monaco, courier, consolas, monospace;
    color: var(--mavis-code-text);
    font-style: italic;
  }

  pre {
    margin-top: 5px;
    margin-bottom: 10px;
    border: 1px solid var(--mavis-border);
    background: var(--mavis-code-block);
    margin: 20px 0;
    padding: 8px;
    text-align: left;
    width: 100%;
    max-width: 100%;
    overflow-x: hidden;
    white-space: pre-wrap;
    word-break: break-word;
    overflow-wrap: anywhere;
  }

  hr {
    width: 100%;
    border: 0;
    border-top: 1px dashed var(--mavis-border-strong);
    margin-top: 6px;
    margin-bottom: 10px;
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    font-family: 'Myriad Pro', 'Lucida Grande', Lucida, Verdana, sans-serif;
    font-weight: bold;
  }

  h1 {
    margin-top: 1em;
    margin-bottom: 1em;
    color: inherit;
    font-size: 22px;
  }

  h2 {
    margin-top: 1em;
    margin-bottom: 1em;
    font-size: 18px;
    color: inherit;
    padding-bottom: 2px;
  }

  h3 {
    margin-top: 1em;
    margin-bottom: 1em;
    font-size: 13px;
    color: inherit;
  }

  h4 {
    margin-top: 1em;
    margin-bottom: 1em;
    font-size: 11px;
    color: inherit;
  }

  h5 {
    margin-top: 1em;
    margin-bottom: 1em;
    padding: 0;
    font-size: 11px;
    color: inherit;
  }

  h6 {
    margin-top: 1em;
    margin-bottom: 1em;
    padding: 0;
    font-size: 11px;
    color: inherit;
  }

  p {
    margin-top: 0;
    margin-bottom: 10px;
  }

  ul {
    list-style: square outside;
    margin: 0 0 0 30px;
    padding: 0 0 12px 6px;
  }

  li {
    margin-top: 7px;
  }

  li[data-task-item='true'] {
    list-style: none;
  }

  .note-section-toggle {
    display: inline-flex;
    width: 15px;
    height: 15px;
    margin-right: 2px;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border-radius: 3px;
    background: var(--mavis-brand-soft);
    color: var(--mavis-muted);
    font-size: 10px;
    line-height: 1;
    cursor: pointer;
    user-select: none;
    vertical-align: -2px;
  }

  .note-section-toggle:hover {
    background: var(--mavis-surface-hover);
    color: var(--mavis-text);
  }

  .note-section-label {
    font-weight: bold;
  }

  .note-section-heading-1 {
    font-size: 20px;
  }

  .note-section-heading-2 {
    font-size: 17px;
  }

  .note-section-heading-3 {
    font-size: 15px;
  }

  .note-section-heading-4,
  .note-section-heading-5,
  .note-section-heading-6 {
    font-size: 13px;
  }

  .note-section-body {
    padding-left: 16px;
    margin-left: 4px;
    border-left: 2px solid var(--mavis-border);
  }

  .note-section-body[data-section-state='closed'] {
    display: none;
  }

  ol {
    list-style-type: decimal;
    list-style-position: outside;
    margin: 0 0 0 30px;
    padding: 0 0 12px 6px;
  }

  ol ol {
    list-style-type: lower-alpha;
    list-style-position: outside;
    margin: 7px 0 0 30px;
    padding: 0 0 0 10px;
  }

  ul ul {
    margin-left: 40px;
    padding: 0 0 0 6px;
  }

  li > p {
    display: inline;
  }

  li > p + p {
    display: block;
  }

  li > a + p {
    display: block;
  }

  table {
    width: 100%;
    min-width: 100%;
    table-layout: auto;

    border-top: 1px solid var(--mavis-border-strong);
    border-left: 1px solid var(--mavis-border-strong);
    border-spacing: 0;

    margin: 0;
    margin-bottom: 20px;
  }

  table th,
  table td {
    width: fit-content;
    min-width: 8rem;
    white-space: normal;
    overflow-wrap: anywhere;
  }

  table th {
    padding: 4px 8px;
    background: var(--mavis-table-header);
    color: var(--mavis-text);
    font-size: 12px;

    border-bottom: 1px solid var(--mavis-border-strong);
    border-right: 1px solid var(--mavis-border-strong);

    @media (max-width: 1260px) {
      font-size: 10px;
    }
  }

  table th p {
    margin: 0;
    padding: 0;
    font-weight: bold;
  }

  table td {
    padding: 2px;
    margin: 0;

    font-size: 12px;
    vertical-align: top;

    border-bottom: 1px solid var(--mavis-border-strong);
    border-right: 1px solid var(--mavis-border-strong);
  }

  table td p {
    margin-bottom: 0;
  }

  table td p + p {
    margin-top: 5px;
  }

  table td p + p + p {
    margin-top: 5px;
  }

  table tr {
    height: 22px;
  }

  form {
    margin: 0;
  }

  button {
    margin: 0;
    height: 20px;
    min-width: 40px;
    width: fit-content;

    border: 1px solid var(--mavis-border-strong);
    border-radius: 3px;

    background: var(--mavis-surface-hover);
    color: var(--mavis-text);

    font-size: 12px;
    cursor: pointer;

    padding: 0 6px;
    white-space: nowrap;
  }

  input[type='checkbox'] {
    appearance: none;
    width: 14px;
    height: 14px;
    border: 1px solid var(--mavis-border-strong);
    border-radius: 2px;
    position: relative;
    cursor: pointer;
  }

  input[type='checkbox']:checked {
    background-color: var(--mavis-success);
    border: 1px solid var(--mavis-border-strong);
  }

  input[type='checkbox']:checked::after {
    content: '✓';
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    color: white;
    font-size: 10px;
    font-weight: bold;
    line-height: 1;
  }

  select {
    vertical-align: middle;
    padding: 0;
    margin: 0 0 3px 0;

    appearance: none;
    background: transparent;
    border: none;

    width: fit-content;
    height: 30px;

    color: var(--mavis-muted) !important;
  }

  textarea {
    width: 100%;
  }

  .katex-display {
    width: 100%;
    max-width: 100%;
    margin-left: 0;
    overflow-x: auto;
    overflow-y: hidden;
  }
`

const MarkdownScrollWrapper = styled.div`
  && {
    width: 100%;
    min-width: 0;
    margin: 0;
  }

  max-width: 100%;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: thin;
  scrollbar-color: var(--mavis-scrollbar) transparent;

  &::-webkit-scrollbar {
    height: 8px;
  }

  &::-webkit-scrollbar-thumb {
    background: var(--mavis-scrollbar);
    border-radius: 6px;
  }
`

const MarkdownInlineScrollWrapper = styled.span`
  display: inline-block;
  max-width: 100%;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  vertical-align: bottom;

  img {
    display: block;
    max-width: none;
  }
`

const EditorShell = styled.div`
  && {
    display: flex;
    width: 100%;
    margin: 0;
    flex-direction: column;
  }
`

const EditorToolbar = styled.div`
  && {
    position: sticky;
    top: var(--mavis-note-header-height, 44px);
    z-index: 3;
    width: 100%;
    margin: 0;
  }

  display: flex;
  align-items: center;
  gap: 4px;
  padding: 3px 10px;
  box-sizing: border-box;
  border-bottom: 1px solid var(--mavis-brand-border);
  background: var(--mavis-surface-subtle);
`

const EditorEmojiAnchor = styled.div`
  && {
    display: flex;
    width: auto;
    margin: 0;
  }

  position: relative;
  align-items: center;
`

const EditorToolButton = styled.button`
  display: flex;
  width: 26px;
  height: 26px;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--mavis-text);
  cursor: pointer;

  &:hover:not(:disabled) {
    background: var(--mavis-brand-soft);
  }

  &:disabled {
    color: var(--mavis-muted);
    cursor: not-allowed;
  }

  svg {
    width: 17px;
    height: 17px;
  }
`

const Editor = styled.textarea<{ $darkMode: boolean }>`
  touch-action: manipulation;
  -webkit-text-size-adjust: 100%;

  width: 100%;
  min-height: 100px;

  resize: none;
  overflow: hidden;
  scrollbar-width: none;

  margin: 10px;
  padding: 20px;

  border: none;
  background: transparent;
  color: ${({ $darkMode }) => ($darkMode ? '#fff' : '#000')};

  &::placeholder {
    color: var(--mavis-muted);
  }

  &:focus {
    border: none;
    outline: none;
    box-shadow: none;
  }
`
