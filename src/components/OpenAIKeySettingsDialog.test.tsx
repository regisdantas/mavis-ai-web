import React from 'react'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import OpenAIKeySettingsDialog from './OpenAIKeySettingsDialog'

const mockSaveOpenAIKey = jest.fn()

jest.mock('../services/openAIKeyService', () => ({
  saveOpenAIKey: (...args: unknown[]) => mockSaveOpenAIKey(...args),
}))

describe('OpenAIKeySettingsDialog', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockSaveOpenAIKey.mockResolvedValue(undefined)
  })

  it('saves a replacement key and confirms success without displaying it', async () => {
    render(<OpenAIKeySettingsDialog uid="user-1" onClose={jest.fn()} />)
    const keyInput = screen.getByLabelText('New OpenAI API key') as HTMLInputElement

    fireEvent.change(keyInput, { target: { value: '  sk-new-key  ' } })
    fireEvent.click(screen.getByRole('button', { name: 'Save API key' }))

    await waitFor(() => {
      expect(mockSaveOpenAIKey).toHaveBeenCalledWith('user-1', 'sk-new-key')
    })
    const successMessage = await screen.findByRole('status')
    expect(successMessage.textContent).toContain('API key saved.')
    expect(keyInput.value).toBe('')
  })

  it('reports save errors', async () => {
    mockSaveOpenAIKey.mockRejectedValueOnce(new Error('Permission denied'))

    render(<OpenAIKeySettingsDialog uid="user-1" onClose={jest.fn()} />)
    fireEvent.change(screen.getByLabelText('New OpenAI API key'), {
      target: { value: 'sk-new-key' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Save API key' }))

    const errorMessage = await screen.findByRole('alert')
    expect(errorMessage.textContent).toContain('Permission denied')
  })
})
