import type { HarnessSessionState } from '../../../services/harnessEngine'

export interface ChatMessageCheckpoint {
  checkpointId: string
  label: string
  artifactCount: number
  createdAt: string
  restored?: boolean
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  harnessDetails?: string
  checkpoint?: ChatMessageCheckpoint
  tokens?: {
    input: number
    output: number
  }
}

export type HarnessTaskStatus = 'pending' | 'in_progress' | 'done'

export interface HarnessTaskStep {
  id: string
  title: string
  status: HarnessTaskStatus
}

export interface HarnessTask {
  id: string
  title: string
  status: HarnessTaskStatus
  steps: HarnessTaskStep[]
}

export interface ChatSession {
  id: string
  title: string
  createdAt: string
  updatedAt: string
  model: string
  /** @deprecated Instructions are always available now; kept for stored sessions. */
  selectedPromptIds: string[]
  messages: ChatMessage[]
  pinned?: boolean
  harness?: HarnessSessionState
}
