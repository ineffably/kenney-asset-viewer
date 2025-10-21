/**
 * Local Assets Context
 * Manages connection to local Kenney assets folder
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import {
  isFileSystemAccessSupported,
  connectLocalAssets,
  disconnectLocalAssets,
  checkLocalAssetsConnection,
  createFileLoader,
} from '../services/localFileAccess'

interface LocalAssetsContextType {
  isSupported: boolean
  isConnected: boolean
  isConnecting: boolean
  directoryName: string | null
  error: string | null
  connect: () => Promise<void>
  disconnect: () => Promise<void>
  loadFile: (remotePath: string) => Promise<string>
}

const LocalAssetsContext = createContext<LocalAssetsContextType | undefined>(undefined)

export function LocalAssetsProvider({ children }: { children: React.ReactNode }) {
  const [directoryHandle, setDirectoryHandle] = useState<any | null>(null)
  const [isConnecting, setIsConnecting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const isSupported = isFileSystemAccessSupported()

  // Check for existing connection on mount
  useEffect(() => {
    if (!isSupported) return

    checkLocalAssetsConnection()
      .then((handle) => {
        if (handle) {
          setDirectoryHandle(handle)
          setError(null)
        }
      })
      .catch((err) => {
        console.error('[Local Assets] Failed to restore connection:', err)
      })
  }, [isSupported])

  const connect = useCallback(async () => {
    setIsConnecting(true)
    setError(null)

    try {
      const handle = await connectLocalAssets()
      setDirectoryHandle(handle)
    } catch (err) {
      const message = (err as Error).message
      setError(message)
      throw err
    } finally {
      setIsConnecting(false)
    }
  }, [])

  const disconnect = useCallback(async () => {
    await disconnectLocalAssets()
    setDirectoryHandle(null)
    setError(null)
  }, [])

  const loadFile = useCallback(
    async (remotePath: string): Promise<string> => {
      const loader = createFileLoader(directoryHandle as any)
      return loader(remotePath)
    },
    [directoryHandle]
  )

  const value: LocalAssetsContextType = {
    isSupported,
    isConnected: directoryHandle !== null,
    isConnecting,
    directoryName: directoryHandle?.name || null,
    error,
    connect,
    disconnect,
    loadFile,
  }

  return (
    <LocalAssetsContext.Provider value={value}>
      {children}
    </LocalAssetsContext.Provider>
  )
}

export function useLocalAssets() {
  const context = useContext(LocalAssetsContext)
  if (context === undefined) {
    throw new Error('useLocalAssets must be used within a LocalAssetsProvider')
  }
  return context
}
