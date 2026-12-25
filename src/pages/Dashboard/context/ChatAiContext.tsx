import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useMemo,
} from 'react'
import uuid from 'react-uuid'
import { executeAI } from '../../../services/aiService'
import { DEFAULT_AI_MODEL, normalizeAIModel } from '../../../services/aiModels'
import {
  getAIErrorMessage,
  isAIConnectionError,
  isAIContentPolicyError,
  isAIRateLimitError,
} from '../../../services/aiErrors'
import { useChatSessions } from '../hooks/useChatSessions'
import { ChatMessage } from '../types/chat'
import {
  createHarnessArtifact,
  createHarnessCheckpoint,
  createDefaultHarnessState,
  executeHarnessTool,
  HarnessArtifact,
  HarnessSessionState,
  harnessAgentInstruction,
  HARNESS_SYSTEM_PROMPT,
  listHarnessArtifacts,
  normalizeHarnessState,
  parseHarnessAgentActionDetailed,
  patchHarnessArtifact,
  restoreHarnessCheckpoint,
  trimHistory,
} from '../../../services/harnessEngine'
import type { HarnessStorage } from '../../../services/harnessEngine'
import { IEntry } from '../hooks/useEntries'
import {
  AISkill,
  collectAIInstructions,
  collectAISkills,
  findAISkillBySlug,
} from '../utils/cardUtils'

export interface ChatAiProviderProps {
  children: ReactNode
  uid: string
  selectedNotesText: string
  noteTitles: string[]
  clearSelectedNotes: () => void
  entries: IEntry[]
  harnessStorage: HarnessStorage
}

const ChatAiContext = createContext<ChatAiContextValue | undefined>(undefined)

const unchangedSystemPrompt = `You are Mavis, my personal AI assistant. If you need the context of Notes which title might be available in the history, ask for them.`

const MAX_HARNESS_ITERATIONS = 12

/** Consecutive unreadable replies tolerated before the run fails. */
/**
 * How many consecutive unreadable replies are tolerated before the run fails.
 * Models that batch actions sometimes need several corrections to converge, so this
 * is generous enough to recover without letting a stuck model spin forever.
 */
const MAX_MALFORMED_REPLIES = 5

const isKnownAIError = (error: unknown) =>
  isAIConnectionError(error) || isAIContentPolicyError(error) || isAIRateLimitError(error)

const getConversationHistory = (messages: ChatMessage[]) =>
  messages
    .filter((message) => !message.harnessDetails)
    .map((message) => `${message.role === 'user' ? 'User' : 'Assistant'}: ${message.content}`)
    .join('\n')

/** Firestore rejects `undefined`, so paused/error states drop the question key entirely. */
const dropQuestion = (state: HarnessSessionState): HarnessSessionState => {
  const { question: _question, ...rest } = state

  return rest as HarnessSessionState
}

/**
 * Finds the `/skill-name` references in an instruction, so the referenced skills are
 * loaded into the request context. A referenced skill is an explicit request to
 * follow it.
 */
const getReferencedSkills = (instruction: string, skills: AISkill[]) => {
  const mentioned = new Set<string>()

  for (const match of instruction.matchAll(
    /(?:^|\s)\/([a-z0-9]+(?:-[a-z0-9]+)*)(?=$|\s|[.,!?;:])/gi
  )) {
    mentioned.add(match[1].toLowerCase())
  }

  if (mentioned.size === 0) {
    return []
  }

  return Array.from(mentioned)
    .map((slug) => findAISkillBySlug(skills, slug))
    .filter((skill): skill is AISkill => skill !== null)
}

const buildHarnessContext = (
  userInstruction: string,
  goal: string,
  includeHistory: boolean,
  messages: ChatMessage[],
  additionalSections: string[] = []
) => {
  const contextSections: string[] = []
  const history = includeHistory ? getConversationHistory(messages) : ''
  const goalIsInHistory =
    Boolean(goal) &&
    includeHistory &&
    messages.some(
      (message) =>
        message.role === 'user' && (message.content === goal || message.content.endsWith(goal))
    )

  if (goal && goal !== userInstruction && !goalIsInHistory) {
    contextSections.push(`Task goal:\n${goal}`)
  }

  contextSections.push(`Current user message:\n${userInstruction}`)

  if (history) {
    contextSections.push(`Conversation:\n${history}`)
  }

  return [...contextSections, ...additionalSections].join('\n\n')
}

const useChatAiState = ({
  uid,
  selectedNotesText,
  noteTitles,
  clearSelectedNotes,
  entries,
  harnessStorage,
}: Omit<ChatAiProviderProps, 'children'>) => {
  const [prompt, setPrompt] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const { sessions, fetchSessions, createSession, updateSession, deleteSession } =
    useChatSessions(uid)
  const [sessionsLoaded, setSessionsLoaded] = useState(false)
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null)
  const currentSessionIdRef = useRef<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isHarnessStopping, setIsHarnessStopping] = useState(false)
  const stopRequestedRef = useRef(false)
  const [selectedModel, setSelectedModel] = useState<string>(DEFAULT_AI_MODEL)
  const [includeHistory, setIncludeHistory] = useState(true)
  const [harness, setHarness] = useState<HarnessSessionState>(createDefaultHarnessState)
  const [artifacts, setArtifacts] = useState<HarnessArtifact[]>([])
  const sessionsRef = useRef(sessions)
  const harnessRef = useRef(harness)

  sessionsRef.current = sessions
  harnessRef.current = harness
  currentSessionIdRef.current = currentSessionId

  const getHistory = useCallback((currentMessages: ChatMessage[]) => {
    return currentMessages
      .map((message) => `${message.role === 'user' ? 'User' : 'Assistant'}: ${message.content}`)
      .join('\n')
  }, [])

  const createNewSession = useCallback(async () => {
    const session = await createSession(selectedModel)

    if (!session) {
      return
    }

    const freshHarness: HarnessSessionState = createDefaultHarnessState()

    setCurrentSessionId(session.id)
    currentSessionIdRef.current = session.id
    setMessages([])
    // a new session starts with no goal, tasks, artifacts or revert history
    harnessRef.current = freshHarness
    setHarness(freshHarness)
    setArtifacts([])
  }, [createSession, selectedModel])

  useEffect(() => {
    if (!sessionsLoaded) {
      return
    }

    if (sessions.length > 0) {
      return
    }

    void createNewSession()
  }, [sessionsLoaded, sessions, createNewSession])

  useEffect(() => {
    const load = async () => {
      await fetchSessions()
      setSessionsLoaded(true)
    }

    void load()
  }, [fetchSessions])

  const loadSession = useCallback(
    (sessionId: string) => {
      if (currentSessionIdRef.current === sessionId) {
        return
      }

      const session = sessions.find((s) => s.id === sessionId)

      if (!session) {
        return
      }

      const sessionHarness = normalizeHarnessState(session.harness)

      setCurrentSessionId(sessionId)
      currentSessionIdRef.current = sessionId
      setMessages(session.messages)
      setSelectedModel(normalizeAIModel(session.model))
      setHarness(sessionHarness)
      harnessRef.current = sessionHarness

      void listHarnessArtifacts(harnessStorage, sessionId).then(setArtifacts)
    },
    [harnessStorage, sessions]
  )

  useEffect(() => {
    if (sessions.length === 0) {
      return
    }

    if (currentSessionId) {
      return
    }

    loadSession(sessions[0].id)
    // Intentionally keyed on the id list: loadSession's identity changes whenever the
    // sessions array does, which would restart this effect on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessions, currentSessionId])

  /**
   * Every AI Instructions note is always available to the harness; there is no
   * per-session selection anymore. It is injected as reference material, not
   * pre-applied, so the agent applies whichever instructions are relevant.
   */
  const aiInstructions = useMemo(() => collectAIInstructions(entries), [entries])

  /**
   * Only the index of the instructions travels with every request. The full text is
   * fetched on demand with read_ai_instruction, so a large instruction set does not
   * inflate every prompt.
   */
  const aiInstructionsIndex = useMemo(
    () =>
      aiInstructions
        .map((instruction, index) => `${index + 1}. ${instruction.title} (id: ${instruction.id})`)
        .join('\n'),
    [aiInstructions]
  )

  /** Every AI Skill the user has written, exposed to the chat for /slug lookups. */
  const skills = useMemo(() => collectAISkills(entries), [entries])

  const saveHarnessState = useCallback(
    async (updatedHarness: HarnessSessionState) => {
      const sessionId = currentSessionIdRef.current

      if (!sessionId) {
        return
      }

      const session = sessionsRef.current.find((candidate) => candidate.id === sessionId)

      if (!session) {
        return
      }

      harnessRef.current = updatedHarness
      setHarness(updatedHarness)

      await updateSession({
        ...session,
        harness: updatedHarness,
        updatedAt: new Date().toISOString(),
      })
    },
    [updateSession]
  )

  const refreshArtifacts = useCallback(async () => {
    const sessionId = currentSessionIdRef.current

    if (!sessionId) {
      setArtifacts([])
      return
    }

    setArtifacts(await listHarnessArtifacts(harnessStorage, sessionId))
  }, [harnessStorage])

  const recordCheckpoint = useCallback(
    async (label: string) => {
      const sessionId = currentSessionIdRef.current

      if (!sessionId) {
        return harnessRef.current
      }

      const checkpoint = await createHarnessCheckpoint(harnessStorage, sessionId, label)

      return { ...harnessRef.current, checkpoints: [...harnessRef.current.checkpoints, checkpoint] }
    },
    [harnessStorage]
  )

  const setHarnessEnabled = useCallback(
    async (enabled: boolean) => {
      await saveHarnessState({ ...harnessRef.current, enabled })
    },
    [saveHarnessState]
  )

  const toggleSelectedArtifact = useCallback(
    async (path: string) => {
      const selectedArtifactPaths = harnessRef.current.selectedArtifactPaths.includes(path)
        ? harnessRef.current.selectedArtifactPaths.filter((selected) => selected !== path)
        : [...harnessRef.current.selectedArtifactPaths, path]

      await saveHarnessState({ ...harnessRef.current, selectedArtifactPaths })
    },
    [saveHarnessState]
  )

  const createArtifact = useCallback(
    async (title: string, content: string) => {
      const sessionId = currentSessionIdRef.current

      if (!sessionId) {
        return
      }

      const checkpointed = await recordCheckpoint(`Before editing artifacts: ${title}`)
      const artifact = await createHarnessArtifact(harnessStorage, sessionId, title, content)

      await saveHarnessState({
        ...checkpointed,
        selectedArtifactPaths: Array.from(
          new Set([...checkpointed.selectedArtifactPaths, artifact.path])
        ),
      })
      await refreshArtifacts()
    },
    [harnessStorage, recordCheckpoint, refreshArtifacts, saveHarnessState]
  )

  const patchArtifact = useCallback(
    async (path: string, findText: string, replaceText: string) => {
      const sessionId = currentSessionIdRef.current

      if (!sessionId) {
        return
      }

      const checkpointed = await recordCheckpoint(`Before editing artifact: ${path}`)
      const artifact = await patchHarnessArtifact(
        harnessStorage,
        sessionId,
        path,
        findText,
        replaceText
      )

      if (artifact.path !== path && checkpointed.selectedArtifactPaths.includes(path)) {
        await saveHarnessState({
          ...checkpointed,
          selectedArtifactPaths: checkpointed.selectedArtifactPaths.map((selected) =>
            selected === path ? artifact.path : selected
          ),
        })
      } else {
        await saveHarnessState(checkpointed)
      }

      await refreshArtifacts()
    },
    [harnessStorage, recordCheckpoint, refreshArtifacts, saveHarnessState]
  )

  const revertToCheckpoint = useCallback(
    async (checkpointId: string) => {
      const sessionId = currentSessionIdRef.current
      const checkpoint = harnessRef.current.checkpoints.find((item) => item.id === checkpointId)

      if (!sessionId || !checkpoint) {
        return
      }

      await restoreHarnessCheckpoint(harnessStorage, sessionId, checkpoint)

      const restoredPaths = new Set(
        (await listHarnessArtifacts(harnessStorage, sessionId)).map((artifact) => artifact.path)
      )

      setMessages((currentMessages) =>
        currentMessages.map((message) =>
          message.checkpoint?.checkpointId === checkpointId
            ? { ...message, checkpoint: { ...message.checkpoint, restored: true } }
            : message
        )
      )

      const session = sessionsRef.current.find((item) => item.id === sessionId)

      if (session) {
        await updateSession({
          ...session,
          messages: session.messages.map((message) =>
            message.checkpoint?.checkpointId === checkpointId
              ? { ...message, checkpoint: { ...message.checkpoint, restored: true } }
              : message
          ),
          updatedAt: new Date().toISOString(),
        })
      }

      await saveHarnessState({
        ...harnessRef.current,
        selectedArtifactPaths: harnessRef.current.selectedArtifactPaths.filter((path) =>
          restoredPaths.has(path)
        ),
      })
      await refreshArtifacts()
    },
    [harnessStorage, refreshArtifacts, saveHarnessState, updateSession]
  )

  const runHarnessTask = useCallback(
    async (userInstruction: string) => {
      const sessionId = currentSessionIdRef.current
      const workingSession = sessionsRef.current.find((session) => session.id === sessionId)

      if (!sessionId || !workingSession) {
        setMessages((currentMessages) => [
          ...currentMessages,
          {
            id: uuid(),
            role: 'assistant',
            content: 'Create or select a chat session before starting the harness.',
          },
        ])

        return
      }

      if (!uid) {
        setMessages((currentMessages) => [
          ...currentMessages,
          {
            id: uuid(),
            role: 'assistant',
            content: 'You must be logged in to use Mavis.',
          },
        ])

        return
      }

      stopRequestedRef.current = false
      setIsHarnessStopping(false)

      const currentHarness = harnessRef.current
      const resumeRun =
        Boolean(currentHarness.goal) &&
        (currentHarness.status === 'waiting' ||
          currentHarness.status === 'paused' ||
          currentHarness.status === 'running')
      const goal = resumeRun ? currentHarness.goal : userInstruction
      const titlesSection =
        noteTitles.length > 0
          ? `Notes:\n${noteTitles.map((title) => `• ${title}`).join('\n')}\n\n`
          : ''
      const transcriptId = uuid()

      /**
       * Every AI request is recorded as its own expandable message, in the order it was
       * sent, so a whole run can be audited request by request. The header lists the
       * index; the bodies live in the per-request messages further down.
       */
      let requestIndex = 0
      const pendingRequests: { id: string; title: string; body: string }[] = []
      let transcriptDetails = [
        '# Harness run',
        '## System prompt',
        HARNESS_SYSTEM_PROMPT,
        '',
        '## Requests sent to the AI',
        'Each request below is recorded in full and can be expanded individually.',
      ].join('\n\n')
      const userMessageId = uuid()
      // The user message is inserted after the checkpoint so the order reads
      // checkpoint -> user request -> harness details.
      let workingMessages: ChatMessage[] = [
        ...messages,
        {
          id: transcriptId,
          role: 'assistant',
          content: 'Harness run',
          harnessDetails: transcriptDetails,
        },
      ]
      const insertUserMessage = (list: ChatMessage[]): ChatMessage[] => {
        // Idempotent: persist() runs many times, and the message must appear once.
        if (list.some((message) => message.id === userMessageId)) {
          return list
        }

        const transcriptIndex = list.findIndex((message) => message.id === transcriptId)

        if (transcriptIndex < 0) {
          return [
            ...list,
            { id: userMessageId, role: 'user', content: `${titlesSection}${userInstruction}` },
          ]
        }

        return [
          ...list.slice(0, transcriptIndex),
          { id: userMessageId, role: 'user', content: `${titlesSection}${userInstruction}` },
          ...list.slice(transcriptIndex),
        ]
      }
      let workingHarness: HarnessSessionState = {
        ...currentHarness,
        enabled: true,
        status: 'running',
        goal,
        tasks: resumeRun ? currentHarness.tasks : [],
      }
      delete workingHarness.question

      const persist = async (
        nextHarness: HarnessSessionState,
        nextMessages: ChatMessage[] = workingMessages
      ) => {
        workingHarness = nextHarness
        workingMessages = insertUserMessage(nextMessages)

        const nextSession = {
          ...workingSession,
          messages: workingMessages,
          harness: nextHarness,
          updatedAt: new Date().toISOString(),
          title: workingSession.title === 'New Chat' ? goal.substring(0, 30) : workingSession.title,
        }

        harnessRef.current = nextHarness

        if (currentSessionIdRef.current === sessionId) {
          setHarness(nextHarness)
          setMessages(workingMessages)
        }

        await updateSession(nextSession)
      }

      /** Adds a note to the run header. */
      const appendTranscript = async (section: string) => {
        transcriptDetails = `${transcriptDetails}\n\n${section}`

        await persist(
          workingHarness,
          workingMessages.map((message) =>
            message.id === transcriptId
              ? { ...message, harnessDetails: transcriptDetails }
              : message
          )
        )
      }

      /**
       * Records one outbound AI request as its own message, immediately before the
       * response message, so the pair reads top to bottom and each is expandable.
       */
      const recordRequest = async (
        label: string,
        request: { system: string; instruction: string; context: string; model: string }
      ) => {
        requestIndex += 1
        const id = uuid()
        const body = [
          `# ${label}`,
          '## Model',
          request.model,
          '## System prompt',
          request.system,
          '## Instruction',
          request.instruction,
          '## Context',
          request.context,
        ].join('\n\n')

        const message: ChatMessage = {
          id,
          role: 'assistant',
          content: `${label} — request ${requestIndex}`,
          harnessDetails: body,
        }

        pendingRequests.push({ id, title: label, body })

        const headerLines = pendingRequests
          .map((entry, index) => `${index + 1}. ${entry.title}`)
          .join('\n')

        transcriptDetails = [
          '# Harness run',
          '## System prompt',
          HARNESS_SYSTEM_PROMPT,
          '',
          '## Requests sent to the AI',
          headerLines,
        ].join('\n\n')

        const headerIndex = workingMessages.findIndex((item) => item.id === transcriptId)
        const nextMessages = [...workingMessages]
        nextMessages[headerIndex] = {
          ...nextMessages[headerIndex],
          harnessDetails: transcriptDetails,
        }

        // Append after the last entry of this run so requests keep chronological order.
        // Inserting at a fixed offset would place each new request above the previous one.
        const lastEntryIndex = nextMessages.reduce(
          (lastIndex, item, index) =>
            item.id === transcriptId || item.harnessDetails ? index : lastIndex,
          headerIndex
        )
        nextMessages.splice(lastEntryIndex + 1, 0, message)

        await persist(workingHarness, nextMessages)

        return id
      }

      /** Appends the model's answer to the request message it belongs to. */
      const recordResponse = async (requestId: string, output: string) => {
        const target = workingMessages.find((message) => message.id === requestId)

        if (!target) {
          return
        }

        const responseMessage: ChatMessage = {
          id: uuid(),
          role: 'assistant',
          content: `Response to request ${
            pendingRequests.findIndex((item) => item.id === requestId) + 1
          }`,
          harnessDetails: output,
        }

        const index = workingMessages.findIndex((message) => message.id === requestId)
        const nextMessages = [...workingMessages]
        nextMessages.splice(index + 1, 0, responseMessage)

        await persist(workingHarness, nextMessages)
      }

      setPrompt('')
      setIsLoading(true)

      try {
        const requestCheckpoint = await createHarnessCheckpoint(
          harnessStorage,
          sessionId,
          `Before request: ${userInstruction}`
        )
        workingHarness = {
          ...workingHarness,
          checkpoints: [...workingHarness.checkpoints, requestCheckpoint],
        }

        // Revert entries are chat messages so each request keeps its own revert point
        // right above that request's harness details, instead of a shared list in the panel.
        const checkpointMessage: ChatMessage = {
          id: requestCheckpoint.id,
          role: 'assistant',
          content: requestCheckpoint.label,
          checkpoint: {
            checkpointId: requestCheckpoint.id,
            label: requestCheckpoint.label,
            artifactCount: requestCheckpoint.artifacts.length,
            createdAt: requestCheckpoint.createdAt,
          },
        }

        await persist(workingHarness, [checkpointMessage, ...workingMessages])

        const contextSections: string[] = []

        const referencedSkills = getReferencedSkills(userInstruction, skills)

        if (referencedSkills.length > 0) {
          // When the user types /skill-name, load the skill so the agent can follow it.
          contextSections.push(
            `Referenced AI Skills:\n${referencedSkills
              .map(
                (skill) =>
                  `/${skill.slug} — ${skill.title}\n${skill.description}\n\n${skill.instruction}`
              )
              .join('\n\n---\n\n')}`
          )
        }

        if (aiInstructionsIndex.trim()) {
          // The index is always in context; the agent reads the ones it needs, so the
          // prompt stays small no matter how many instructions exist.
          contextSections.push(
            `AI Instructions available (read the relevant ones with read_ai_instruction):\n${aiInstructionsIndex}`
          )
        }

        if (selectedNotesText.trim()) {
          contextSections.push(`Selected notes:\n${selectedNotesText}`)
        }

        const selectedArtifacts = artifacts.filter((artifact) =>
          harness.selectedArtifactPaths.includes(artifact.path)
        )

        if (selectedArtifacts.length > 0) {
          contextSections.push(
            `Selected artifacts:\n${selectedArtifacts
              .map((artifact) => `Path: ${artifact.path}\n${artifact.content}`)
              .join('\n\n---\n\n')}`
          )
        }

        const promptContext = buildHarnessContext(
          userInstruction,
          goal,
          includeHistory,
          messages,
          contextSections
        )
        await appendTranscript(`## Context provided\n${promptContext}`)

        let toolHistory = ''
        let stopped = false
        let malformedReplies = 0
        /** Set when the previous reply was rejected; prepended to the next request. */
        let correctionNotice = ''

        for (let iteration = 1; iteration <= MAX_HARNESS_ITERATIONS; iteration += 1) {
          if (currentSessionIdRef.current !== sessionId || stopRequestedRef.current) {
            const wasStopped = stopRequestedRef.current && currentSessionIdRef.current === sessionId

            await persist(
              dropQuestion({
                ...workingHarness,
                status: wasStopped ? 'idle' : 'paused',
              }),
              wasStopped
                ? [
                    ...workingMessages,
                    {
                      id: uuid(),
                      role: 'assistant' as const,
                      content: 'Harness stopped.',
                    },
                  ]
                : workingMessages
            )
            stopped = true
            break
          }

          // A rejected reply puts the correction first, where it cannot be skimmed past.
          const agentInstruction = [correctionNotice, harnessAgentInstruction(iteration)]
            .filter(Boolean)
            .join('\n\n')

          if (correctionNotice) {
            await appendTranscript(`## Correction sent to the agent\n${correctionNotice}`)
            correctionNotice = ''
          }

          const agentContext = [
            promptContext,
            toolHistory ? `Harness activity:\n${trimHistory(toolHistory)}` : '',
          ]
            .filter(Boolean)
            .join('\n\n')

          // The full outbound payload is recorded before the call is made, so a failed
          // or slow request is still inspectable.
          const requestMessageId = await recordRequest(`Iteration ${iteration}`, {
            system: HARNESS_SYSTEM_PROMPT,
            instruction: agentInstruction,
            context: agentContext,
            model: selectedModel,
          })

          const result = await executeAI(
            uid,
            HARNESS_SYSTEM_PROMPT,
            agentInstruction,
            agentContext,
            selectedModel
          )
          await recordResponse(requestMessageId, result.output_text)

          if (currentSessionIdRef.current !== sessionId || stopRequestedRef.current) {
            const wasStopped = stopRequestedRef.current && currentSessionIdRef.current === sessionId

            await persist(
              dropQuestion({
                ...workingHarness,
                status: wasStopped ? 'idle' : 'paused',
              }),
              wasStopped
                ? [
                    ...workingMessages,
                    {
                      id: uuid(),
                      role: 'assistant' as const,
                      content: 'Harness stopped.',
                    },
                  ]
                : workingMessages
            )
            stopped = true
            break
          }

          let action
          let ignoredCount = 0

          try {
            const parsed = parseHarnessAgentActionDetailed(result.output_text)

            action = parsed.action
            ignoredCount = parsed.ignoredCount

            if (ignoredCount > 0) {
              // The extra actions are dropped, not executed, so the model's intent is
              // preserved in order without stalling the whole run.
              correctionNotice = `You returned ${
                ignoredCount + 1
              } actions in one reply. Only the first was executed. Reply with exactly ONE JSON object from now on.`
              await appendTranscript(
                `### Ignored extra actions\nThe model sent ${
                  ignoredCount + 1
                } actions; only the first was executed.`
              )
            }
          } catch (parseError) {
            // A malformed reply must not kill the run: tell the agent what was wrong
            // and let it retry, but give up after a few consecutive failures.
            malformedReplies += 1
            const parseMessage =
              parseError instanceof Error ? parseError.message : 'The reply could not be read.'

            if (malformedReplies > MAX_MALFORMED_REPLIES) {
              throw new Error(
                `The agent could not produce a single valid action after ${MAX_MALFORMED_REPLIES} attempts. Last error: ${parseMessage}`
              )
            }

            // The correction has to be loud: it is repeated ahead of the activity log
            // and states the rule concretely, because a soft reminder is ignored.
            correctionNotice = [
              'YOUR LAST REPLY WAS REJECTED.',
              `Reason: ${parseMessage}`,
              'Reply with EXACTLY ONE JSON object and nothing else. Do not combine a tool call with a progress action. If you must both run a tool and ask the user something, run the tool now and ask on a later turn.',
            ].join(' ')

            await appendTranscript(`### Invalid action\n${parseMessage}`)
            continue
          }

          malformedReplies = 0

          if (action.type === 'tool') {
            if (action.name === 'create_artifact' || action.name === 'patch_artifact') {
              const label =
                action.name === 'create_artifact'
                  ? `Before editing artifacts: ${action.title}`
                  : `Before editing artifact: ${action.path}`
              const checkpoint = await createHarnessCheckpoint(harnessStorage, sessionId, label)
              workingHarness = {
                ...workingHarness,
                checkpoints: [...workingHarness.checkpoints, checkpoint],
              }
            }

            const toolResult = await executeHarnessTool(harnessStorage, sessionId, action)
            toolHistory += `${toolHistory ? '\n\n' : ''}${JSON.stringify(action)}\n${toolResult}`
            await appendTranscript(
              `### Tool request\n${JSON.stringify(
                action,
                null,
                2
              )}\n\n### Tool result\n${toolResult}`
            )

            if (
              action.name === 'create_artifact' ||
              action.name === 'patch_artifact' ||
              action.name === 'edit_note'
            ) {
              if (currentSessionIdRef.current === sessionId) {
                setArtifacts(await listHarnessArtifacts(harnessStorage, sessionId))
              }
            }

            await persist({ ...workingHarness, status: 'running' })

            continue
          }

          const status: HarnessSessionState['status'] =
            action.state === 'question'
              ? 'waiting'
              : action.state === 'complete'
              ? 'completed'
              : 'running'
          const visibleMessage =
            action.state === 'question'
              ? [action.message.trim(), action.question].filter(Boolean).join('\n\n')
              : action.message.trim()

          const nextMessages = visibleMessage
            ? [
                ...workingMessages,
                { id: uuid(), role: 'assistant' as const, content: visibleMessage },
              ]
            : workingMessages
          await persist(
            {
              ...workingHarness,
              status,
              tasks: action.tasks,
              ...(action.state === 'question' && action.question
                ? { question: action.question }
                : {}),
            },
            nextMessages
          )

          if (action.state === 'question' || action.state === 'complete') {
            stopped = true
            break
          }

          if (action.message.trim()) {
            toolHistory += `${toolHistory ? '\n\n' : ''}Progress: ${action.message.trim()}`
          }
        }

        if (!stopped) {
          const limitMessage = `Harness paused after ${MAX_HARNESS_ITERATIONS} iterations. Send another message to continue the task.`
          await appendTranscript(`## Harness paused\n${limitMessage}`)
          await persist(dropQuestion({ ...workingHarness, status: 'paused' }), [
            ...workingMessages,
            { id: uuid(), role: 'assistant' as const, content: limitMessage },
          ])
        }
      } catch (error) {
        console.error('Mavis harness error:', error)

        // Errors the user can act on (moderation, rate limits, connectivity) get a
        // plain-language message; the raw provider text never reaches the chat.
        const errorMessage =
          error instanceof Error && !isKnownAIError(error)
            ? error.message
            : getAIErrorMessage(error)

        try {
          await appendTranscript(`## Harness error\n${errorMessage}`)
          await persist(dropQuestion({ ...workingHarness, status: 'error' }), [
            ...workingMessages,
            { id: uuid(), role: 'assistant' as const, content: errorMessage },
          ])
        } catch (saveError) {
          console.error('Failed to persist the harness error.', saveError)

          if (currentSessionIdRef.current === sessionId) {
            setHarness(dropQuestion({ ...workingHarness, status: 'error' }))
            setMessages([
              ...workingMessages,
              { id: uuid(), role: 'assistant' as const, content: errorMessage },
            ])
          }
        }
      } finally {
        stopRequestedRef.current = false
        setIsHarnessStopping(false)
        setIsLoading(false)
      }
    },
    [
      aiInstructionsIndex,
      artifacts,
      harness.selectedArtifactPaths,
      harnessStorage,
      includeHistory,
      messages,
      noteTitles,
      selectedModel,
      selectedNotesText,
      uid,
      updateSession,
    ]
  )

  /**
   * Asks the running loop to stop. The current request finishes, then the loop exits
   * at its next check, so no further tool calls are made.
   */
  const stopHarness = useCallback(() => {
    if (!isLoading) {
      return
    }

    stopRequestedRef.current = true
    setIsHarnessStopping(true)
  }, [isLoading])

  const sendDirectPrompt = useCallback(
    async (userInstruction: string) => {
      if (!uid) {
        setMessages((currentMessages) => [
          ...currentMessages,
          { id: uuid(), role: 'assistant', content: 'You must be logged in to use Mavis.' },
        ])

        return
      }

      const titlesSection =
        noteTitles.length > 0
          ? `Notes:\n${noteTitles.map((title) => `• ${title}`).join('\n')}\n\n`
          : ''
      const history = getHistory(messages)
      const userMessage: ChatMessage = {
        id: uuid(),
        role: 'user',
        content: `${titlesSection}${userInstruction}`,
      }

      setMessages((currentMessages) => {
        const updatedMessages = [...currentMessages, userMessage]
        const currentSession = sessionsRef.current.find(
          (session) => session.id === currentSessionIdRef.current
        )

        if (currentSession) {
          void updateSession({
            ...currentSession,
            messages: updatedMessages,
            updatedAt: new Date().toISOString(),
            title:
              currentSession.title === 'New Chat'
                ? userInstruction.substring(0, 30)
                : currentSession.title,
          })
        }

        return updatedMessages
      })
      setPrompt('')
      setIsLoading(true)

      const contextSections: string[] = []

      if (includeHistory && history) {
        contextSections.push(`History:\n${history}`)
      }

      if (selectedNotesText.trim()) {
        contextSections.push(`Context:\n${selectedNotesText}`)
      }

      const context = contextSections.join('\n\n')

      try {
        const promptSections = [unchangedSystemPrompt, aiInstructionsIndex].filter(Boolean)
        const result = await executeAI(
          uid,
          promptSections.join('\n\n'),
          userInstruction,
          context,
          selectedModel
        )
        const assistantMessage: ChatMessage = {
          id: uuid(),
          role: 'assistant',
          content: result.output_text.trim() || 'No response was returned.',
          tokens: {
            input: result.usage?.input_tokens || 0,
            output: result.usage?.output_tokens || 0,
          },
        }

        setMessages((currentMessages) => {
          const updatedMessages = [...currentMessages, assistantMessage]
          const currentSession = sessionsRef.current.find(
            (session) => session.id === currentSessionIdRef.current
          )

          if (currentSession) {
            void updateSession({
              ...currentSession,
              messages: updatedMessages,
              updatedAt: new Date().toISOString(),
              title:
                currentSession.title === 'New Chat'
                  ? userInstruction.substring(0, 30)
                  : currentSession.title,
            })
          }

          return updatedMessages
        })

        clearSelectedNotes()
      } catch (error) {
        console.error('Mavis error:', error)

        setMessages((currentMessages) => [
          ...currentMessages,
          { id: uuid(), role: 'assistant', content: getAIErrorMessage(error) },
        ])
      } finally {
        setIsLoading(false)
      }
    },
    [
      clearSelectedNotes,
      getHistory,
      includeHistory,
      messages,
      noteTitles,
      selectedModel,
      selectedNotesText,
      aiInstructionsIndex,
      uid,
      updateSession,
    ]
  )

  const sendPrompt = useCallback(async () => {
    const userInstruction = prompt.trim()

    if (!userInstruction || isLoading) {
      return
    }

    if (harnessRef.current.enabled) {
      setPrompt('')
      await runHarnessTask(userInstruction)

      return
    }

    await sendDirectPrompt(userInstruction)
  }, [prompt, isLoading, runHarnessTask, sendDirectPrompt])

  const summarizeHistory = useCallback(async () => {
    if (isLoading || messages.length === 0) {
      return
    }

    if (!uid) {
      setMessages((currentMessages) => [
        ...currentMessages,
        {
          id: uuid(),
          role: 'assistant',
          content: 'You must be logged in to use Mavis.',
        },
      ])

      return
    }

    const history = getHistory(messages)

    const summaryPrompt = `Summarize the entire conversation history into one comprehensive, self-contained message.

Include all important information from the conversation, especially:

- Every requirement and specification
- Every decision that was made
- Every implementation detail
- Every instruction and constraint
- Important facts, dates, names, titles, values, and references
- Code-related decisions, expected behavior, and affected files or components
- Problems, errors, solutions, and changes that were discussed
- Rejected alternatives and the reasons they were rejected
- Open questions, unresolved issues, assumptions, and pending tasks
- The current state of the work
- Clear next steps, if any

Preserve the meaning and intent of the original conversation. Do not invent information or make decisions that were not made. Clearly distinguish confirmed decisions from suggestions, assumptions, and unresolved points.

Write the result in Markdown using clear sections and bullet points. Make it detailed enough that a new conversation could continue the work using only this summary. Do not mention that you are summarizing. Do not omit technical details.`

    setIsLoading(true)

    try {
      const result = await executeAI(
        uid,
        `${unchangedSystemPrompt}\n\n${aiInstructionsIndex}`,
        summaryPrompt,
        `Conversation history:\n${history}`,
        selectedModel
      )

      const summaryMessage: ChatMessage = {
        id: uuid(),
        role: 'assistant',
        content: result.output_text.trim() || 'No summary was returned.',
        tokens: {
          input: result.usage?.input_tokens || 0,
          output: result.usage?.output_tokens || 0,
        },
      }

      setMessages([summaryMessage])
      const currentSession = sessions.find((session) => session.id === currentSessionId)

      if (currentSession) {
        await updateSession({
          ...currentSession,
          messages: [summaryMessage],
          updatedAt: new Date().toISOString(),
        })
      }
    } catch (error) {
      console.error('Mavis summary error:', error)

      const errorMessage = getAIErrorMessage(error)

      setMessages((currentMessages) => [
        ...currentMessages,
        {
          id: uuid(),
          role: 'assistant',
          content: errorMessage,
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }, [
    isLoading,
    messages,
    uid,
    getHistory,
    selectedModel,
    currentSessionId,
    sessions,
    updateSession,
    aiInstructionsIndex,
  ])

  const deleteMessage = useCallback(
    async (messageId: string) => {
      if (!currentSessionId) {
        return
      }

      const currentSession = sessions.find((session) => session.id === currentSessionId)

      if (!currentSession) {
        return
      }

      const updatedMessages =
        messageId === 'all'
          ? []
          : currentSession.messages.filter((message) => message.id !== messageId)

      setMessages(updatedMessages)

      await updateSession({
        ...currentSession,
        messages: updatedMessages,
        updatedAt: new Date().toISOString(),
      })
    },
    [currentSessionId, sessions, updateSession]
  )

  const clearMessages = useCallback(async () => {
    if (!currentSessionId) {
      return
    }

    const currentSession = sessions.find((session) => session.id === currentSessionId)

    if (!currentSession) {
      return
    }

    setMessages([])

    await updateSession({
      ...currentSession,
      messages: [],
      updatedAt: new Date().toISOString(),
    })
  }, [currentSessionId, sessions, updateSession])

  const removeSession = useCallback(
    async (sessionId: string) => {
      await deleteSession(sessionId)

      if (currentSessionId === sessionId) {
        const remainingSessions = sessions.filter((session) => session.id !== sessionId)

        if (remainingSessions.length > 0) {
          loadSession(remainingSessions[0].id)
        } else {
          await createNewSession()
        }
      }
    },
    [deleteSession, currentSessionId, sessions, loadSession, createNewSession]
  )

  const toggleSessionPin = useCallback(
    async (sessionId: string) => {
      const session = sessions.find((currentSession) => currentSession.id === sessionId)

      if (!session) {
        return
      }

      await updateSession({
        ...session,
        pinned: !session.pinned,
      })
    },
    [sessions, updateSession]
  )

  return {
    prompt,
    setPrompt,

    aiInstructions,
    skills,

    messages,
    isLoading,

    sessions,
    currentSessionId,
    createNewSession,
    loadSession,
    deleteSession,
    removeSession,
    toggleSessionPin,

    sendPrompt,
    deleteMessage,
    clearMessages,
    summarizeHistory,

    selectedModel,
    setSelectedModel,

    includeHistory,
    setIncludeHistory,

    harness,
    isHarnessStopping,
    stopHarness,
    artifacts,
    toggleSelectedArtifact,
    refreshArtifacts,
    createArtifact,
    patchArtifact,
    revertToCheckpoint,
    setHarnessEnabled,
    runHarnessTask,
  }
}

type ChatAiContextValue = ReturnType<typeof useChatAiState>

export function ChatAiProvider({
  children,
  uid,
  selectedNotesText,
  noteTitles,
  clearSelectedNotes,
  entries,
  harnessStorage,
}: ChatAiProviderProps) {
  const value = useChatAiState({
    uid,
    selectedNotesText,
    noteTitles,
    clearSelectedNotes,
    entries,
    harnessStorage,
  })

  return <ChatAiContext.Provider value={value}>{children}</ChatAiContext.Provider>
}

export function useChatAi() {
  const context = useContext(ChatAiContext)

  if (!context) {
    throw new Error('useChatAi must be used inside a ChatAiProvider')
  }

  return context
}
