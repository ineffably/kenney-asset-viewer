/**
 * Smoke tests for Local Assets Context
 */

import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import { LocalAssetsProvider, useLocalAssets } from '../../src/library/local-assets-context'
import * as localFileAccess from '../../src/services/localFileAccess'

jest.mock('../../src/services/localFileAccess')

const mockLocalFileAccess = localFileAccess as jest.Mocked<typeof localFileAccess>

const TestComponent = () => {
  const { isSupported, isConnected } = useLocalAssets()
  return (
    <div>
      <div data-testid="is-supported">{String(isSupported)}</div>
      <div data-testid="is-connected">{String(isConnected)}</div>
    </div>
  )
}

describe('Local Assets Context - Smoke Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockLocalFileAccess.isFileSystemAccessSupported.mockReturnValue(true)
    mockLocalFileAccess.checkLocalAssetsConnection.mockResolvedValue(null)
  })

  it('should provide context values', async () => {
    render(
      <LocalAssetsProvider>
        <TestComponent />
      </LocalAssetsProvider>
    )

    await waitFor(() => {
      expect(screen.getByTestId('is-supported')).toHaveTextContent('true')
      expect(screen.getByTestId('is-connected')).toHaveTextContent('false')
    })
  })

  it('should throw error when used outside provider', () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation()

    expect(() => {
      render(<TestComponent />)
    }).toThrow('useLocalAssets must be used within a LocalAssetsProvider')

    consoleSpy.mockRestore()
  })
})
