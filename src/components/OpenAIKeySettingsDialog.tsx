import React, { FormEvent, useState } from 'react'
import { createPortal } from 'react-dom'
import styled from 'styled-components'
import { FiX } from 'react-icons/fi'
import { saveOpenAIKey } from '../services/openAIKeyService'

interface OpenAIKeySettingsDialogProps {
  uid: string
  onClose: () => void
}

const OpenAIKeySettingsDialog: React.FC<OpenAIKeySettingsDialogProps> = ({ uid, onClose }) => {
  const [apiKey, setApiKey] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmedKey = apiKey.trim()

    if (!trimmedKey || saving) {
      return
    }

    setSaving(true)
    setError('')
    setSaved(false)

    try {
      await saveOpenAIKey(uid, trimmedKey)
      setApiKey('')
      setSaved(true)
    } catch (saveError) {
      console.error('Failed to save the OpenAI API key.', saveError)
      setError(
        saveError instanceof Error ? saveError.message : 'Could not save the OpenAI API key.'
      )
    } finally {
      setSaving(false)
    }
  }

  return createPortal(
    <Overlay
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !saving) {
          onClose()
        }
      }}
    >
      <Dialog
        role="dialog"
        aria-modal="true"
        aria-labelledby="openai-key-dialog-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <DialogHeader>
          <DialogTitle id="openai-key-dialog-title">OpenAI API key</DialogTitle>
          <CloseButton
            type="button"
            aria-label="Close API key settings"
            onClick={onClose}
            disabled={saving}
          >
            <FiX aria-hidden="true" />
          </CloseButton>
        </DialogHeader>

        <Description>
          Enter a new key to replace the saved one. The existing key is never displayed.
        </Description>

        <form onSubmit={(event) => void handleSubmit(event)}>
          <ApiKeyInput
            type="password"
            autoComplete="new-password"
            autoFocus
            aria-label="New OpenAI API key"
            placeholder="sk-..."
            value={apiKey}
            onChange={(event) => setApiKey(event.target.value)}
          />

          {error && <ErrorMessage role="alert">{error}</ErrorMessage>}
          {saved && <SuccessMessage role="status">API key saved.</SuccessMessage>}

          <DialogActions>
            <CancelButton type="button" onClick={onClose} disabled={saving}>
              Cancel
            </CancelButton>
            <SaveButton type="submit" disabled={saving || !apiKey.trim()}>
              {saving ? 'Saving...' : 'Save API key'}
            </SaveButton>
          </DialogActions>
        </form>
      </Dialog>
    </Overlay>,
    document.body
  )
}

export default OpenAIKeySettingsDialog

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1100000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: rgba(13, 11, 34, 0.55);
`

const Dialog = styled.div`
  width: min(440px, 100%);
  padding: 18px;
  border: 1px solid var(--mavis-brand-border);
  border-radius: 14px;
  background: var(--mavis-surface);
  box-shadow: 0 16px 48px rgba(13, 11, 34, 0.28);
`

const DialogHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

const DialogTitle = styled.h2`
  margin: 0;
  color: var(--mavis-text);
  font-size: 17px;
  font-weight: 600;
`

const CloseButton = styled.button`
  display: flex;
  width: 32px;
  height: 32px;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--mavis-muted);
  cursor: pointer;

  &:hover:not(:disabled) {
    background: var(--mavis-surface-hover);
  }

  &:disabled {
    cursor: not-allowed;
  }
`

const Description = styled.p`
  margin: 12px 0;
  color: var(--mavis-text-secondary);
  font-size: 13px;
  line-height: 1.5;
`

const ApiKeyInput = styled.input`
  width: 100%;
  min-height: 42px;
  padding: 10px 12px;
  border: 1px solid var(--mavis-border);
  border-radius: 8px;
  background: var(--mavis-input);
  color: var(--mavis-text);
  font: inherit;

  &:focus {
    outline: 2px solid rgba(91, 75, 216, 0.3);
    border-color: var(--mavis-brand);
  }
`

const ErrorMessage = styled.p`
  margin: 10px 0 0;
  color: var(--mavis-danger-text);
  font-size: 13px;
`

const SuccessMessage = styled.p`
  margin: 10px 0 0;
  color: var(--mavis-success-text, #16804a);
  font-size: 13px;
`

const DialogActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 16px;
`

const CancelButton = styled.button`
  min-height: 36px;
  padding: 0 12px;
  border: 1px solid var(--mavis-border);
  border-radius: 8px;
  background: var(--mavis-surface-subtle);
  color: var(--mavis-text-secondary);
  font: inherit;
  cursor: pointer;
`

const SaveButton = styled.button`
  min-height: 36px;
  padding: 0 14px;
  border: 0;
  border-radius: 8px;
  background: var(--mavis-brand);
  color: #fff;
  font: inherit;
  cursor: pointer;

  &:disabled {
    background: var(--mavis-disabled);
    cursor: not-allowed;
  }
`
