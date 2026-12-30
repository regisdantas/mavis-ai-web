import React from 'react'
import styled from 'styled-components'
import {
  FiSend,
  FiCopy,
  FiTrash2,
  FiMaximize2,
  FiMinimize2,
  FiX,
  FiCpu,
  FiFileText,
  FiMoreHorizontal,
  FiPackage,
  FiRotateCcw,
  FiSquare,
} from 'react-icons/fi'
import { IconButton } from '../../../styles/global'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { useClickOutside } from '../../../hooks/useClickOutside'
import { useChatAi } from '../context/ChatAiContext'
import { MdOutlineLayersClear, MdHistoryToggleOff, MdOutlineSummarize } from 'react-icons/md'
import { TbMessagesOff } from 'react-icons/tb'
import { ChatMessage } from '../types/chat'
import mavis from '../../../assets/mavis.png'
import { AVAILABLE_AI_MODELS } from '../../../services/aiModels'
import { AISkill } from '../utils/cardUtils'
import { formatConversationForClipboard } from '../utils/conversationExport'
import {
  getSkillToken,
  insertSkillReference,
  matchSkills,
  SkillToken,
} from '../utils/skillAutocomplete'
import { startsWithTaskItem, firstLineText } from '../../../services/taskList'

const modelsAvailable = AVAILABLE_AI_MODELS

interface ChatProps {
  uid: string
  selectedNotesText: string
  noteTitles: string[]
  notesCount: number
  clearSelectedNotes: () => void
  onShowArtifactNote?: (entryId: string) => void
  noteDocked?: boolean
  activeTab?: 'chat' | 'note'
}

export const Chat: React.FC<ChatProps> = ({
  uid,
  selectedNotesText,
  noteTitles,
  notesCount,
  clearSelectedNotes,
  onShowArtifactNote,
  noteDocked = false,
  activeTab = 'chat',
}) => {
  const [isExpanded, setIsExpanded] = React.useState(false)
  const showChat = !noteDocked || activeTab === 'chat'
  const {
    prompt,
    setPrompt,
    messages,
    isLoading,
    sendPrompt,
    deleteMessage,

    selectedModel,
    setSelectedModel,

    includeHistory,
    setIncludeHistory,

    summarizeHistory,

    harness,
    isHarnessStopping,
    stopHarness,
    skills,
    artifacts,
    refreshArtifacts,
    revertToCheckpoint,
    setHarnessEnabled,
  } = useChatAi()

  const [modelPickerOpen, setModelPickerOpen] = React.useState(false)
  const [artifactPickerOpen, setArtifactPickerOpen] = React.useState(false)
  const artifactPickerRef = React.useRef<HTMLDivElement>(null)
  const [chatToolsOpen, setChatToolsOpen] = React.useState(false)
  const [skillToken, setSkillToken] = React.useState<SkillToken | null>(null)
  const [activeSkillIndex, setActiveSkillIndex] = React.useState(0)
  const chatTextareaRef = React.useRef<HTMLTextAreaElement>(null)
  const chatToolsRef = React.useRef<HTMLDivElement>(null)
  const textareaWrapperRef = React.useRef<HTMLDivElement>(null)
  const modelPickerRef = React.useRef<HTMLDivElement>(null)
  const chatHistoryRef = React.useRef<HTMLDivElement>(null)
  const chatMessageRefs = React.useRef<Record<string, HTMLDivElement | null>>({})
  const [chatScrollProgress, setChatScrollProgress] = React.useState(0)

  const updateChatScrollProgress = React.useCallback((element: HTMLDivElement) => {
    const maxScrollTop = element.scrollHeight - element.clientHeight
    const progress = maxScrollTop > 0 ? element.scrollTop / maxScrollTop : 0

    setChatScrollProgress(Math.min(1, Math.max(0, progress)))
  }, [])

  const handleChatHistoryScroll = React.useCallback(
    (event: React.UIEvent<HTMLDivElement>) => {
      updateChatScrollProgress(event.currentTarget)
    },
    [updateChatScrollProgress]
  )

  React.useLayoutEffect(() => {
    const chatHistory = chatHistoryRef.current

    if (!chatHistory) {
      return
    }

    chatHistory.scrollTop = Math.max(0, chatHistory.scrollHeight - chatHistory.clientHeight)
    updateChatScrollProgress(chatHistory)
  }, [isLoading, messages, updateChatScrollProgress])

  const closeModelPicker = React.useCallback(() => setModelPickerOpen(false), [])
  const closeArtifactPicker = React.useCallback(() => setArtifactPickerOpen(false), [])
  const closeChatTools = React.useCallback(() => setChatToolsOpen(false), [])
  const closeSkillAutocomplete = React.useCallback(() => setSkillToken(null), [])

  useClickOutside(modelPickerRef, closeModelPicker)
  useClickOutside(artifactPickerRef, closeArtifactPicker)
  useClickOutside(chatToolsRef, closeChatTools)
  useClickOutside(textareaWrapperRef, closeSkillAutocomplete)

  const handleModelPickerClick = () => {
    setModelPickerOpen((isOpen) => !isOpen)
  }

  const handleCopyAll = async () => {
    if (messages.length === 0) {
      return
    }

    await navigator.clipboard.writeText(formatConversationForClipboard(messages))
    setChatToolsOpen(false)
  }

  const handleClearMessages = () => {
    deleteMessage('all')
    setChatToolsOpen(false)
  }

  const handleSummarizeHistory = () => {
    void summarizeHistory()
    setChatToolsOpen(false)
  }

  const handleToggleHarness = async () => {
    try {
      await setHarnessEnabled(!harness.enabled)
    } catch (error) {
      console.error('Failed to update the harness mode.', error)
    }
  }

  const handleCopyMessage = async (content: string) => {
    await navigator.clipboard.writeText(content)
  }

  const handleCopyInput = async () => {
    if (!prompt.trim()) {
      return
    }

    await navigator.clipboard.writeText(prompt)
  }

  const handleClearInput = () => {
    setPrompt('')
  }

  const matchingSkills = React.useMemo(
    () => matchSkills(skills, skillToken?.query || ''),
    [skills, skillToken]
  )

  const updateSkillToken = (value: string, cursor: number | null) => {
    setSkillToken(getSkillToken(value, cursor ?? value.length))
    setActiveSkillIndex(0)
  }

  const applySkillReference = (skill: AISkill) => {
    if (!skillToken) {
      return
    }

    const next = insertSkillReference(prompt, skillToken, skill)
    setPrompt(next.value)
    setSkillToken(null)
    window.requestAnimationFrame(() => {
      chatTextareaRef.current?.focus()
      chatTextareaRef.current?.setSelectionRange(next.cursor, next.cursor)
    })
  }

  const scrollToChatMessage = React.useCallback((id: string) => {
    const chatHistory = chatHistoryRef.current
    const message = chatMessageRefs.current[id]

    if (!chatHistory || !message) {
      return
    }

    const chatHistoryTop = chatHistory.getBoundingClientRect().top
    const messageTop = message.getBoundingClientRect().top

    chatHistory.scrollTo({
      top: Math.max(0, chatHistory.scrollTop + messageTop - chatHistoryTop - 12),
      behavior: 'smooth',
    })
  }, [])

  return (
    <ChatContainer $hidden={!showChat} data-testid="chat-container">
      <ChatHistoryArea>
        <ChatHistory
          ref={chatHistoryRef}
          role="log"
          aria-label="Chat messages"
          onScroll={handleChatHistoryScroll}
        >
          {messages.length === 0 && !isLoading && (
            <ChatWelcome>
              <ChatWelcomeAvatar>
                <ChatWelcomeImage src={mavis} alt="" />
              </ChatWelcomeAvatar>
              <ChatWelcomeTitle>Hi, I'm Mavis.</ChatWelcomeTitle>
              <ChatWelcomeText>
                Your files, ideas, and memories are ready when you need them. Ask me to help you
                find a thread, make a plan, or think something through.
              </ChatWelcomeText>
            </ChatWelcome>
          )}
          {messages.map((message) => (
            <MessageContainer
              key={message.id}
              ref={(element) => {
                chatMessageRefs.current[message.id] = element
              }}
              role={message.role}
            >
              <MessageInfo role={message.role}>
                {message.tokens && (
                  <span>
                    In: {message.tokens.input}tks Out: {message.tokens.output}tks
                  </span>
                )}
              </MessageInfo>
              <ChatMessageBubble role={message.role}>
                {message.checkpoint ? (
                  <CheckpointMessage data-testid="revert-entry">
                    <CheckpointIcon aria-hidden="true">
                      <FiRotateCcw />
                    </CheckpointIcon>
                    <CheckpointBody>
                      <CheckpointLabel>{message.checkpoint.label}</CheckpointLabel>
                      <CheckpointMeta>
                        {message.checkpoint.artifactCount} artifact
                        {message.checkpoint.artifactCount === 1 ? '' : 's'} ·{' '}
                        {new Date(message.checkpoint.createdAt).toLocaleTimeString()}
                        {message.checkpoint.restored ? ' · restored' : ''}
                      </CheckpointMeta>
                    </CheckpointBody>
                    <CheckpointRevert
                      type="button"
                      title={`Revert artifacts to ${message.checkpoint.label}`}
                      disabled={isLoading || message.checkpoint.restored}
                      onClick={() => void revertToCheckpoint(message.checkpoint!.checkpointId)}
                    >
                      {message.checkpoint.restored ? 'Restored' : 'Revert'}
                    </CheckpointRevert>
                  </CheckpointMessage>
                ) : message.harnessDetails ? (
                  <HarnessMessageDetails data-testid="harness-details">
                    <summary>{message.content}</summary>
                    <pre>{message.harnessDetails}</pre>
                  </HarnessMessageDetails>
                ) : (
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      table({ node: _node, children, ...props }) {
                        return (
                          <ChatTableScrollWrapper>
                            <table {...props}>{children}</table>
                          </ChatTableScrollWrapper>
                        )
                      },
                      li({ node: _node, children, ...props }) {
                        const taskItem = startsWithTaskItem(
                          firstLineText((props as any).node).trim()
                        )

                        return (
                          <li {...props} data-task-item={taskItem ? 'true' : undefined}>
                            {children}
                          </li>
                        )
                      },
                    }}
                  >
                    {message.content}
                  </ReactMarkdown>
                )}
              </ChatMessageBubble>
              <MessageTools role={message.role}>
                <IconButton
                  title="Copy message"
                  onClick={() =>
                    void handleCopyMessage(
                      message.harnessDetails
                        ? `${message.content}\n\n${message.harnessDetails}`
                        : message.content
                    )
                  }
                >
                  <FiCopy />
                </IconButton>
                <IconButton title="Delete message" onClick={() => deleteMessage(message.id)}>
                  <FiTrash2 />
                </IconButton>
              </MessageTools>
            </MessageContainer>
          ))}
          {isLoading && <ChatMessageBubble role="assistant">Thinking...</ChatMessageBubble>}
        </ChatHistory>
        <ChatMiniMap
          messages={messages}
          scrollProgress={chatScrollProgress}
          onScrollToMessage={scrollToChatMessage}
        />
      </ChatHistoryArea>
      {!harness.enabled && (
        <HarnessDisabledNotice role="status" data-testid="harness-disabled">
          Harness mode is off. Mavis will answer directly without planning tasks or writing
          artifacts.
        </HarnessDisabledNotice>
      )}
      {harness.enabled && (
        <HarnessProgressPanel role="status" aria-label="Harness task progress">
          <HarnessProgressHeading>
            <strong>Harness</strong>
            <HarnessHeadingRight>
              <span data-testid="harness-status">{harness.status.replace('_', ' ')}</span>
              {(harness.status === 'running' || isLoading) && (
                <HarnessStopButton
                  type="button"
                  title={isHarnessStopping ? 'Stopping the harness…' : 'Stop the harness'}
                  aria-label="Stop the harness"
                  disabled={isHarnessStopping}
                  onClick={stopHarness}
                >
                  <FiSquare />
                  <span>{isHarnessStopping ? 'Stopping' : 'Stop'}</span>
                </HarnessStopButton>
              )}
            </HarnessHeadingRight>
          </HarnessProgressHeading>
          {harness.goal && <HarnessGoal>{harness.goal}</HarnessGoal>}
          {harness.question && <HarnessQuestionText>{harness.question}</HarnessQuestionText>}
          {harness.tasks.length > 0 && (
            <HarnessTaskList>
              {harness.tasks.map((task) => (
                <li key={task.id}>
                  <TaskStatusIcon $status={task.status} />
                  <span>{task.title}</span>
                  {task.steps.length > 0 && (
                    <small>
                      {task.steps
                        .map((step) => `${stepStatusMark(step.status)} ${step.title}`)
                        .join(' · ')}
                    </small>
                  )}
                </li>
              ))}
            </HarnessTaskList>
          )}
        </HarnessProgressPanel>
      )}
      <ChatInputArea expanded={isExpanded}>
        <ChatInputContainer>
          <ChatInputHeader>
            <ArtifactPicker ref={artifactPickerRef}>
              <FlatIconButton
                title="Session artifacts"
                onClick={() => {
                  setModelPickerOpen(false)
                  setArtifactPickerOpen((isOpen) => !isOpen)
                }}
              >
                <FiFileText />
                <IconButtonLabel>Artifacts ({artifacts.length})</IconButtonLabel>
              </FlatIconButton>

              {artifactPickerOpen && (
                <ModelDropdown data-testid="artifacts-menu">
                  <ArtifactMenuHeader>
                    <strong>Session artifacts</strong>
                    <span>{artifacts.length}</span>
                  </ArtifactMenuHeader>
                  {artifacts.length === 0 ? (
                    <ModelOption as="span">
                      <span>No artifacts in this session</span>
                    </ModelOption>
                  ) : (
                    artifacts.map((artifact) => (
                      <ArtifactOption
                        key={artifact.path}
                        type="button"
                        title={`Show ${artifact.title} in the notes explorer`}
                        onClick={() => {
                          onShowArtifactNote?.(artifact.path)
                          setArtifactPickerOpen(false)
                        }}
                      >
                        <FiFileText aria-hidden="true" />
                        <span className="artifact-title">{artifact.title}</span>
                      </ArtifactOption>
                    ))
                  )}
                  <ArtifactMenuFooter>
                    <button type="button" onClick={() => void refreshArtifacts()}>
                      Refresh
                    </button>
                  </ArtifactMenuFooter>
                </ModelDropdown>
              )}
            </ArtifactPicker>
            <ModelPicker ref={modelPickerRef}>
              <FlatIconButton
                style={{ margin: '0px !important' }}
                title="Selecionar modelo de IA"
                onClick={handleModelPickerClick}
              >
                <FiCpu />
                <IconButtonLabel>{selectedModel}</IconButtonLabel>
              </FlatIconButton>

              {modelPickerOpen && (
                <ModelDropdown>
                  {modelsAvailable.map((model) => (
                    <ModelOption
                      key={model}
                      className={selectedModel === model ? 'selected' : ''}
                      onClick={() => {
                        setSelectedModel(model)
                        setModelPickerOpen(false)
                      }}
                      title={model}
                    >
                      <FiCpu />
                      <span>{model}</span>
                    </ModelOption>
                  ))}
                </ModelDropdown>
              )}
            </ModelPicker>
            <ChatInfo>Notes: {notesCount}</ChatInfo>
          </ChatInputHeader>
          <TextareaWrapper ref={textareaWrapperRef}>
            {skillToken && (
              <SkillAutocomplete role="listbox" aria-label="AI Skills suggestions">
                <SkillAutocompleteHeading>
                  AI Skills matching /{skillToken.query}
                </SkillAutocompleteHeading>
                {matchingSkills.length > 0 ? (
                  matchingSkills.map((skill, index) => (
                    <SkillSuggestion
                      key={skill.slug}
                      type="button"
                      role="option"
                      aria-selected={index === activeSkillIndex}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => applySkillReference(skill)}
                    >
                      <strong>/{skill.slug}</strong>
                      <span>{skill.title}</span>
                      {skill.description && <small>{skill.description}</small>}
                    </SkillSuggestion>
                  ))
                ) : (
                  <SkillAutocompleteEmpty>No matching AI Skills</SkillAutocompleteEmpty>
                )}
              </SkillAutocomplete>
            )}
            <ChatTextarea
              ref={chatTextareaRef}
              expanded={isExpanded}
              value={prompt}
              placeholder="Ask Mavis...  (type / for AI Skills)"
              disabled={isLoading}
              onChange={(event) => {
                setPrompt(event.target.value)
                updateSkillToken(event.target.value, event.target.selectionStart)
              }}
              onKeyDown={(event) => {
                if (skillToken && matchingSkills.length > 0) {
                  if (event.key === 'ArrowDown') {
                    event.preventDefault()
                    setActiveSkillIndex((index) => (index + 1) % matchingSkills.length)
                    return
                  }

                  if (event.key === 'ArrowUp') {
                    event.preventDefault()
                    setActiveSkillIndex((index) =>
                      index === 0 ? matchingSkills.length - 1 : index - 1
                    )
                    return
                  }

                  if (event.key === 'Tab' || (event.key === 'Enter' && !event.shiftKey)) {
                    event.preventDefault()
                    applySkillReference(matchingSkills[activeSkillIndex] || matchingSkills[0])
                    return
                  }
                }

                if (event.key === 'Escape') {
                  setSkillToken(null)
                  return
                }

                if (event.key === 'Enter' && !event.shiftKey) {
                  event.preventDefault()
                  setSkillToken(null)
                  void sendPrompt()
                }
              }}
            />
            <ChatActions>
              <ChatToolsPicker ref={chatToolsRef}>
                <IconButton
                  title="Chat options"
                  aria-label="Chat options"
                  aria-expanded={chatToolsOpen}
                  onClick={() => setChatToolsOpen((open) => !open)}
                >
                  <FiMoreHorizontal />
                </IconButton>
                {chatToolsOpen && (
                  <ChatToolsMenu role="menu" aria-label="Chat options">
                    <button type="button" role="menuitem" onClick={handleSummarizeHistory}>
                      <MdOutlineSummarize />
                      Summarize chat
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => void handleCopyAll()}
                      disabled={messages.length === 0}
                    >
                      <FiCopy />
                      Copy all
                      <span>{messages.length}</span>
                    </button>
                    <button
                      type="button"
                      role="menuitemcheckbox"
                      aria-checked={includeHistory}
                      onClick={() => setIncludeHistory(!includeHistory)}
                    >
                      <MdHistoryToggleOff />
                      Include history
                      <span>{includeHistory ? 'On' : 'Off'}</span>
                    </button>
                    <button type="button" role="menuitem" onClick={handleClearMessages}>
                      <TbMessagesOff />
                      Clear chat
                    </button>
                  </ChatToolsMenu>
                )}
              </ChatToolsPicker>
              <HarnessToggleButton
                $enabled={harness.enabled}
                data-harness-enabled={harness.enabled}
                title={harness.enabled ? 'Disable harness mode' : 'Enable harness mode'}
                aria-label={harness.enabled ? 'Disable harness mode' : 'Enable harness mode'}
                aria-pressed={harness.enabled}
                disabled={isLoading}
                onClick={() => void handleToggleHarness()}
              >
                <FiPackage />
              </HarnessToggleButton>
              <IconButton
                title={isExpanded ? 'Collapse' : 'Expand'}
                onClick={() => setIsExpanded((old) => !old)}
              >
                {isExpanded ? <FiMinimize2 /> : <FiMaximize2 />}
              </IconButton>
              <IconButton
                title="Copy input"
                onClick={() => void handleCopyInput()}
                disabled={!prompt.trim()}
              >
                <FiCopy />
              </IconButton>
              <IconButton
                title="Send prompt"
                onClick={() => void sendPrompt()}
                disabled={isLoading || !prompt.trim()}
              >
                <FiSend />
              </IconButton>
              <IconButton title="Clear input" onClick={handleClearInput} disabled={!prompt.trim()}>
                <FiX />
              </IconButton>
              <IconButton
                title="Clear selected notes"
                onClick={clearSelectedNotes}
                disabled={notesCount === 0}
              >
                <MdOutlineLayersClear />
              </IconButton>
            </ChatActions>
          </TextareaWrapper>
        </ChatInputContainer>
      </ChatInputArea>
    </ChatContainer>
  )
}

interface ChatMiniMapProps {
  messages: ChatMessage[]
  scrollProgress: number
  onScrollToMessage: (id: string) => void
}

const ChatMiniMap: React.FC<ChatMiniMapProps> = ({
  messages,
  scrollProgress,
  onScrollToMessage,
}) => {
  const containerRef = React.useRef<HTMLDivElement>(null)

  React.useLayoutEffect(() => {
    const container = containerRef.current

    if (!container) {
      return
    }

    const maxScrollTop = container.scrollHeight - container.clientHeight
    container.scrollTop = Math.max(0, maxScrollTop * scrollProgress)
  }, [messages, scrollProgress])

  return (
    <ChatMiniMapContainer ref={containerRef} role="group" aria-label="Chat message minimap">
      {messages.map((message, index) => (
        <ChatMiniMapMessage
          key={message.id}
          type="button"
          aria-label={`Go to ${message.role} message ${index + 1}`}
          title={`${message.role === 'user' ? 'You' : 'Mavis'} message ${index + 1}`}
          $role={message.role}
          style={{
            height: `${Math.min(Math.max(Math.ceil(message.content.length / 80) * 8, 8), 60)}px`,
          }}
          onClick={() => onScrollToMessage(message.id)}
        />
      ))}
    </ChatMiniMapContainer>
  )
}

const MessageContainer = styled.div<{ role: string }>`
  display: flex;
  flex-direction: column;

  align-items: ${({ role }) => (role === 'user' ? 'flex-end' : 'flex-start')};
`

const ChatWelcome = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  max-width: 380px;
  margin: auto;
  padding: 24px;
  text-align: center;
`

const ChatWelcomeAvatar = styled.div`
  width: 92px;
  height: 92px;
  margin-bottom: 16px;
  overflow: hidden;
  border: 1px solid var(--mavis-brand-border);
  border-radius: 50%;
  background: radial-gradient(circle at 50% 25%, var(--mavis-surface), var(--mavis-brand-soft));
  box-shadow: 0 8px 24px rgba(36, 32, 68, 0.12);
`

const ChatWelcomeImage = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 8%;
`

const ChatWelcomeTitle = styled.h2`
  margin: 0 0 8px;
  color: var(--mavis-brand-deep);
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.04em;
`

const ChatWelcomeText = styled.p`
  max-width: 340px;
  margin: 0;
  color: var(--mavis-muted);
  font-size: 13px;
  line-height: 1.6;
`

const MessageTools = styled.div<{ role: string }>`
  display: flex;
  gap: 4px;
  margin-top: 2px;
  opacity: 0.7;
  align-self: ${({ role }) => (role === 'user' ? 'flex-end' : 'flex-start')};
  transition: opacity 0.15s ease;
  &:hover {
    opacity: 1;
  }
`

const MessageInfo = styled.div<{ role: string }>`
  font-size: 10px;
  color: var(--mavis-muted);
  margin-bottom: 2px;
  align-self: ${({ role }) => (role === 'user' ? 'flex-end' : 'flex-start')};
  white-space: nowrap;
`

const SkillAutocomplete = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: calc(100% + 6px);
  z-index: 40;
  display: flex;
  max-height: 260px;
  flex-direction: column;
  gap: 2px;
  padding: 5px;
  overflow-y: auto;
  border: 1px solid var(--mavis-brand-border);
  border-radius: 9px;
  background: var(--mavis-surface);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.16);
`

const SkillAutocompleteHeading = styled.div`
  padding: 2px 8px 4px;
  color: var(--mavis-muted);
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
`

const SkillAutocompleteEmpty = styled.div`
  padding: 8px;
  color: var(--mavis-muted);
  font-size: 11px;
`

const SkillSuggestion = styled.button`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 2px 8px;
  padding: 6px 8px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--mavis-text);
  cursor: pointer;
  font: inherit;
  font-size: 11px;
  text-align: left;

  strong {
    color: var(--mavis-brand);
  }

  small {
    grid-column: 1 / -1;
    color: var(--mavis-muted);
    font-size: 10px;
  }

  &:hover,
  &[aria-selected='true'] {
    background: var(--mavis-brand-soft);
  }
`

const TextareaWrapper = styled.div`
  position: relative;
  width: 100%;
  margin: 0;
  padding: 0;
`

const ChatInputHeader = styled.span`
  font-size: 12px;
  color: var(--mavis-muted);
  margin-bottom: 4px;
  gap: 30px;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
`

const ChatInfo = styled.span`
  font-size: 12px;
  color: var(--mavis-muted);
`

const ChatActions = styled.div`
  position: absolute;
  right: 0px;
  bottom: 0px;
  display: flex;
  flex-direction: row;
  gap: 2px;
  z-index: 2;
`

const ChatToolsPicker = styled.div`
  position: relative;
`

const ChatToolsMenu = styled.div`
  position: absolute;
  right: 0;
  bottom: calc(100% + 7px);
  z-index: 40;
  display: flex;
  width: 190px;
  flex-direction: column;
  gap: 3px;
  padding: 5px;
  border: 1px solid var(--mavis-brand-border);
  border-radius: 9px;
  background: var(--mavis-surface);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.16);

  button {
    display: flex;
    min-height: 34px;
    align-items: center;
    gap: 8px;
    padding: 5px 8px;
    border: 0;
    border-radius: 6px;
    background: transparent;
    color: var(--mavis-text);
    font: inherit;
    font-size: 11px;
    text-align: left;
    cursor: pointer;
  }

  button:hover:not(:disabled),
  button[aria-checked='true'] {
    background: var(--mavis-brand-soft);
  }

  button:disabled {
    color: var(--mavis-disabled);
    cursor: default;
  }

  button > span {
    margin-left: auto;
    color: var(--mavis-muted);
    font-size: 10px;
  }
`

const HarnessToggleButton = styled(IconButton)<{ $enabled: boolean }>`
  background: ${({ $enabled }) => ($enabled ? 'var(--mavis-brand-soft)' : 'transparent')};

  && svg {
    color: ${({ $enabled }) => ($enabled ? 'var(--mavis-brand)' : 'var(--mavis-muted)')} !important;
  }
`

const ChatContainer = styled.div<{ $hidden?: boolean }>`
  display: ${({ $hidden }) => ($hidden ? 'none' : 'flex')};
  width: 100%;
  flex-direction: column;
  height: 100%;
  background: var(--mavis-page);
`

const ChatHistoryArea = styled.div`
  flex: 1;
  min-height: 0;
  display: flex;
  overflow: hidden;
  background: var(--mavis-surface-subtle);
`

const ChatHistory = styled.div`
  flex: 1;
  min-width: 0;
  min-height: 0;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow-y: scroll;
  scrollbar-width: thin;
  background: var(--mavis-surface-subtle);
  scrollbar-color: var(--mavis-scrollbar) var(--mavis-surface-subtle);
  &::-webkit-scrollbar {
    width: 12px;
  }

  &::-webkit-scrollbar-track {
    background: var(--mavis-surface-subtle);
  }

  &::-webkit-scrollbar-thumb {
    background: var(--mavis-scrollbar);
    border-radius: 6px;
    border: 2px solid var(--mavis-surface-subtle);
  }

  &::-webkit-scrollbar-thumb:hover {
    background: var(--mavis-border-strong);
  }

  &,
  p,
  li,
  span,
  strong,
  em,
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    color: inherit;
  }
`

const ChatMiniMapContainer = styled.div`
  flex: 0 0 20px;
  width: 20px;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 12px 3px;
  overflow-y: auto;
  border-left: 1px solid var(--mavis-brand-border);
  background: var(--mavis-panel);
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }

  @media (max-width: 768px) {
    display: none;
  }
`

const ChatMiniMapMessage = styled.button<{ $role: ChatMessage['role'] }>`
  width: 100%;
  min-height: 5px;
  flex-shrink: 0;
  padding: 0;
  border: 0;
  border-radius: 3px;
  background: ${({ $role }) => ($role === 'user' ? '#5b4bd8' : '#c4b5fd')};
  opacity: 0.75;

  &:hover {
    opacity: 1;
  }
`

const ChatTableScrollWrapper = styled.div`
  width: 100%;
  min-width: 0;
  max-width: 100%;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: thin;
  scrollbar-color: #c6c0e8 transparent;

  &::-webkit-scrollbar {
    height: 8px;
  }

  &::-webkit-scrollbar-thumb {
    background: #c6c0e8;
    border-radius: 6px;
  }
`

const ChatMessageBubble = styled.div<{ role: string }>`
  max-width: 100%;
  min-width: 0;
  padding: 10px 14px;
  border-radius: 12px;
  white-space: pre-wrap;
  word-break: break-word;
  align-self: ${({ role }) => (role === 'user' ? 'flex-end' : 'flex-start')};
  background: ${({ role }) => (role === 'user' ? 'var(--mavis-brand)' : 'var(--mavis-surface)')};
  color: ${({ role }) => (role === 'user' ? '#fff' : 'var(--mavis-text)')};
  padding: 20px;
  margin: 0;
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
    max-width: 100%;
    overflow-x: hidden;
    white-space: pre-wrap;
    word-break: break-word;
    overflow-wrap: anywhere;
  }

  hr {
    color: var(--mavis-divider);
    width: 100%;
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
  }

  ul {
    list-style: square outside;
    margin: 0 0 0 30px;
    padding: 0 0 12px 6px;
  }

  li {
    margin-top: 0px;
  }

  li[data-task-item='true'] {
    list-style: none;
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
    display: inline-block;
    vertical-align: start;
    margin: 0 6px 0 0;
    width: 14px;
    height: 14px;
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

  img {
    max-width: 45vw;
  }
`

const stepStatusMark = (status: 'pending' | 'in_progress' | 'done') =>
  status === 'done' ? '✓' : status === 'in_progress' ? '▸' : '○'

const ArtifactPicker = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`

const ArtifactMenuHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 2px 8px 6px;
  color: var(--mavis-muted);
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
`

const ArtifactOption = styled.button`
  display: flex;
  width: 100%;
  align-items: center;
  gap: 8px;
  padding: 5px 8px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--mavis-text);
  cursor: pointer;
  font-size: 11px;
  text-align: left;

  svg {
    flex: 0 0 auto;
    width: 13px;
    height: 13px;
    color: var(--mavis-brand);
  }

  &:hover {
    background: var(--mavis-secondary-bg-hover);
  }

  .artifact-title {
    flex: 1 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`

const ArtifactMenuFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  padding: 6px 8px 2px;
  border-top: 1px solid var(--mavis-brand-border);

  button {
    border: 0;
    background: transparent;
    color: var(--mavis-brand);
    cursor: pointer;
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
`

const HarnessMessageDetails = styled.details`
  margin: 0;

  summary {
    cursor: pointer;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--mavis-brand);
  }

  pre {
    max-height: 320px;
    margin: 6px 0 0;
    padding: 8px;
    border-radius: 8px;
    background: var(--mavis-code-block);
    color: var(--mavis-text-secondary);
    font-size: 10px;
    line-height: 1.5;
    overflow: auto;
    white-space: pre-wrap;
    word-break: break-word;
  }
`

const HarnessDisabledNotice = styled.div`
  margin: 6px 8px;
  padding: 6px 10px;
  border: 1px dashed var(--mavis-border-strong);
  border-radius: 10px;
  color: var(--mavis-muted);
  font-size: 11px;
  line-height: 1.5;
`

const HarnessProgressPanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 6px 8px;
  padding: 8px 10px;
  border: 1px solid var(--mavis-brand-border);
  border-radius: 10px;
  background: var(--mavis-brand-soft);
  color: var(--mavis-text-secondary);
  font-size: 11px;
`

const HarnessProgressHeading = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  color: var(--mavis-brand);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
`

const HarnessHeadingRight = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`

const HarnessStopButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border: 1px solid var(--mavis-danger-border, #fecaca);
  border-radius: 999px;
  background: var(--mavis-danger-background, #fff1f2);
  color: var(--mavis-danger);
  cursor: pointer;
  font: inherit;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;

  svg {
    width: 10px;
    height: 10px;
    fill: currentColor;
  }

  &:hover:not(:disabled) {
    border-color: var(--mavis-danger);
  }

  &:disabled {
    cursor: progress;
    opacity: 0.7;
  }
`

const HarnessGoal = styled.p`
  margin: 0;
  color: var(--mavis-text);
  font-size: 11px;
  font-weight: 600;
`

const HarnessQuestionText = styled.p`
  margin: 0;
  padding: 6px 8px;
  border-left: 3px solid var(--mavis-brand);
  border-radius: 6px;
  background: var(--mavis-panel);
  color: var(--mavis-text);
  font-size: 12px;
  line-height: 1.5;
`

const HarnessTaskList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;

  li {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
  }

  small {
    flex-basis: 100%;
    padding-left: 20px;
    color: var(--mavis-muted);
    font-size: 10px;
  }
`

const TaskStatusIcon = styled.span<{ $status: 'pending' | 'in_progress' | 'done' }>`
  width: 14px;
  height: 14px;
  flex: 0 0 14px;
  border-radius: 50%;
  border: 2px solid
    ${({ $status }) =>
      $status === 'done'
        ? 'var(--mavis-success)'
        : $status === 'in_progress'
        ? 'var(--mavis-brand)'
        : 'var(--mavis-border-strong)'};
  background: ${({ $status }) => ($status === 'done' ? 'var(--mavis-success)' : 'transparent')};
`

const CheckpointMessage = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 4px 0;
  padding: 6px 10px;
  border: 1px dashed var(--mavis-border-strong);
  border-radius: 10px;
  background: var(--mavis-surface);
  color: var(--mavis-text-secondary);
  font-size: 11px;
`

const CheckpointIcon = styled.span`
  display: flex;
  align-items: center;
  color: var(--mavis-brand);

  svg {
    width: 14px;
    height: 14px;
  }
`

const CheckpointBody = styled.div`
  display: flex;
  flex: 1 1 auto;
  min-width: 0;
  flex-direction: column;
  gap: 1px;
`

const CheckpointLabel = styled.span`
  overflow: hidden;
  color: var(--mavis-text);
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
`

const CheckpointMeta = styled.small`
  color: var(--mavis-muted);
  font-size: 10px;
`

const CheckpointRevert = styled.button`
  flex: 0 0 auto;
  padding: 3px 8px;
  border: 1px solid var(--mavis-brand-border);
  border-radius: 999px;
  background: var(--mavis-brand-soft);
  color: var(--mavis-brand);
  cursor: pointer;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;

  &:hover:not(:disabled) {
    border-color: var(--mavis-brand);
  }

  &:disabled {
    background: transparent;
    color: var(--mavis-muted);
    cursor: not-allowed;
  }
`

const ChatInputArea = styled.div<{ expanded: boolean }>`
  border-top: 1px solid var(--mavis-brand-border);
  padding: 10px;
  margin: 0;
  background: var(--mavis-panel);
  ${({ expanded }) =>
    expanded &&
    `
      position: fixed;
      inset: 0;
      z-index: 9999;
    `}
`

const ChatInputContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 2px;
  background: var(--mavis-panel);
`

const ChatTextarea = styled.textarea<{ expanded: boolean }>`
  resize: none;
  min-height: ${({ expanded }) => (expanded ? 'calc(100vh - 80px)' : '80px')};
  max-height: ${({ expanded }) => (expanded ? 'calc(100vh - 80px)' : '300px')};
  width: 100%;
  border: 1px solid var(--mavis-border);
  border-radius: 8px;
  background: var(--mavis-input);
  color: var(--mavis-text);
  padding: 10px;
  margin-bottom: 30px !important;
  font-size: 14px;
  &:focus {
    outline: none;
    border-color: var(--mavis-brand);
  }
`
const ModelPicker = styled.div`
  padding: 0px;
  position: relative;
  width: auto;
`

export const FlatIconButton = styled.div`
  width: 100% !important;
  height: 20px;

  display: flex;
  align-items: center;
  justify-content: flex-start;

  gap: 10px;
  padding: 0 10px;
  margin: 0px !important;

  border-radius: 10px;
  transition: all 0.2s;

  svg {
    flex-shrink: 0;
  }

  span {
    white-space: nowrap;
    overflow: hidden;
  }

  &:hover {
    background: var(--mavis-brand-soft);
  }

  input {
    background: transparent;
    border: none;
    outline: none;
    color: var(--mavis-text);
  }
`

const IconButtonLabel = styled.span`
  display: flex;
  flex: 1;
  min-width: 0;
  width: fit-content;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

const ModelDropdown = styled.div`
  position: absolute;

  bottom: 42px;
  left: 0;

  min-width: 160px;
  max-width: 280px;
  max-height: 280px;

  display: flex;
  flex-direction: column;
  gap: 2px;

  overflow-y: auto;

  background: var(--mavis-surface);
  border: 1px solid var(--mavis-brand-border);
  border-radius: 14px;
  padding: 4px;

  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.08);

  z-index: 100;
`

const ModelOption = styled.span`
  width: 100%;
  min-height: 30px;

  display: flex;
  align-items: center;
  gap: 8px;

  text-align: left;

  border: none;
  border-radius: 10px;

  background: var(--mavis-surface-subtle);
  color: var(--mavis-text-secondary);

  padding: 8px 10px;

  cursor: pointer;
  transition: 0.2s;

  margin: 0 !important;

  overflow: hidden;

  span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &:hover {
    background: var(--mavis-surface-hover);
  }

  &.selected {
    background: #5b4bd8;
    color: white;
  }
`
const PromptPicker = styled.div`
  position: relative;
`
