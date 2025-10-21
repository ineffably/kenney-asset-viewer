/**
 * Local File Access Service
 * Safe, read-only access to local Kenney assets using File System Access API
 *
 * Security Features:
 * - User must explicitly select folder (OS permission dialog)
 * - Read-only access (cannot modify or delete)
 * - Sandboxed to selected folder only
 * - Clear disconnect functionality
 */

// Type declarations for File System Access API
interface FileSystemDirectoryHandle {
  kind: 'directory'
  name: string
  getFileHandle(name: string, options?: { create?: boolean }): Promise<FileSystemFileHandle>
  getDirectoryHandle(name: string, options?: { create?: boolean }): Promise<FileSystemDirectoryHandle>
  values(): AsyncIterableIterator<FileSystemHandle>
  queryPermission(descriptor?: { mode?: 'read' | 'readwrite' }): Promise<PermissionState>
  requestPermission(descriptor?: { mode?: 'read' | 'readwrite' }): Promise<PermissionState>
  removeEntry(name: string, options?: { recursive?: boolean }): Promise<void>
  resolve(possibleDescendant: FileSystemHandle): Promise<string[] | null>
  isSameEntry(other: FileSystemHandle): Promise<boolean>
}

interface FileSystemFileHandle {
  kind: 'file'
  name: string
  getFile(): Promise<File>
  isSameEntry(other: FileSystemHandle): Promise<boolean>
}

type FileSystemHandle = FileSystemDirectoryHandle | FileSystemFileHandle

declare global {
  interface Window {
    showDirectoryPicker?: (options?: {
      mode?: 'read' | 'readwrite'
      startIn?: 'desktop' | 'documents' | 'downloads' | 'music' | 'pictures' | 'videos'
    }) => Promise<FileSystemDirectoryHandle>
  }
}

const DB_NAME = 'kenney-asset-viewer'
const STORE_NAME = 'directory-handles'
const HANDLE_KEY = 'assets-directory'

/**
 * Check if File System Access API is supported
 */
export function isFileSystemAccessSupported(): boolean {
  return 'showDirectoryPicker' in window
}

/**
 * Store directory handle in IndexedDB for persistence
 */
async function storeDirectoryHandle(handle: FileSystemDirectoryHandle): Promise<void> {
  const db = await openDatabase()
  const transaction = db.transaction(STORE_NAME, 'readwrite')
  const store = transaction.objectStore(STORE_NAME)
  store.put(handle, HANDLE_KEY)

  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve()
    transaction.onerror = () => reject(transaction.error)
  })
}

/**
 * Retrieve stored directory handle from IndexedDB
 */
async function getStoredDirectoryHandle(): Promise<FileSystemDirectoryHandle | null> {
  try {
    const db = await openDatabase()
    const transaction = db.transaction(STORE_NAME, 'readonly')
    const store = transaction.objectStore(STORE_NAME)
    const request = store.get(HANDLE_KEY)

    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result || null)
      request.onerror = () => reject(request.error)
    })
  } catch {
    return null
  }
}

/**
 * Clear stored directory handle
 */
async function clearStoredDirectoryHandle(): Promise<void> {
  const db = await openDatabase()
  const transaction = db.transaction(STORE_NAME, 'readwrite')
  const store = transaction.objectStore(STORE_NAME)
  store.delete(HANDLE_KEY)

  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve()
    transaction.onerror = () => reject(transaction.error)
  })
}

/**
 * Open IndexedDB database
 */
function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1)

    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve(request.result)

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME)
      }
    }
  })
}

/**
 * Request user to select the Kenney assets directory
 */
export async function connectLocalAssets(): Promise<FileSystemDirectoryHandle> {
  if (!isFileSystemAccessSupported()) {
    throw new Error('File System Access API not supported in this browser. Please use Chrome, Edge, or another Chromium-based browser.')
  }

  try {
    const handle = await window.showDirectoryPicker!({
      mode: 'read', // Read-only for safety
      startIn: 'documents',
    })

    // Store for future sessions
    await storeDirectoryHandle(handle)

    console.log('[Local Assets] Connected to:', handle.name)
    return handle
  } catch (error) {
    if ((error as Error).name === 'AbortError') {
      throw new Error('User cancelled directory selection')
    }
    throw error
  }
}

/**
 * Disconnect from local assets
 */
export async function disconnectLocalAssets(): Promise<void> {
  await clearStoredDirectoryHandle()
  console.log('[Local Assets] Disconnected')
}

/**
 * Check if we have a stored directory handle and verify permission
 */
export async function checkLocalAssetsConnection(): Promise<FileSystemDirectoryHandle | null> {
  const handle = await getStoredDirectoryHandle()
  if (!handle) {
    return null
  }

  // Verify we still have permission
  const permission = await handle.queryPermission({ mode: 'read' })
  if (permission === 'granted') {
    console.log('[Local Assets] Restored connection to:', handle.name)
    return handle
  }

  // Permission denied or prompt - try to request again
  const requestPermission = await handle.requestPermission({ mode: 'read' })
  if (requestPermission === 'granted') {
    return handle
  }

  // Permission denied, clear the stored handle
  await clearStoredDirectoryHandle()
  return null
}

/**
 * Get a file from the local assets directory
 * @param handle - Directory handle
 * @param path - Path relative to the assets directory (e.g., "Input Prompts/Pixel 16/accept.png")
 */
export async function getLocalFile(
  handle: FileSystemDirectoryHandle,
  path: string
): Promise<File | null> {
  try {
    const parts = path.split('/').filter(p => p.length > 0)
    let currentHandle: FileSystemDirectoryHandle | FileSystemFileHandle = handle

    // Navigate through directories
    for (let i = 0; i < parts.length - 1; i++) {
      if (currentHandle.kind === 'directory') {
        currentHandle = await currentHandle.getDirectoryHandle(parts[i])
      }
    }

    // Get the file
    if (currentHandle.kind === 'directory') {
      const fileName = parts[parts.length - 1]
      const fileHandle = await currentHandle.getFileHandle(fileName)
      return await fileHandle.getFile()
    }

    return null
  } catch (error) {
    console.debug('[Local Assets] File not found:', path, error)
    return null
  }
}

/**
 * Convert File to a usable URL (data URL or object URL)
 */
export function fileToURL(file: File): string {
  return URL.createObjectURL(file)
}

/**
 * Create a local file loader with fallback to remote
 */
export function createFileLoader(handle: FileSystemDirectoryHandle | null) {
  return async (remotePath: string): Promise<string> => {
    if (!handle) {
      return remotePath // No local connection, use remote
    }

    try {
      // Extract the relative path from the remote URL
      // Example: /assets/Input%20Prompts/Pixel%2016/accept.png
      const match = remotePath.match(/\/assets\/(.+)$/)
      if (!match) {
        return remotePath
      }

      const relativePath = decodeURIComponent(match[1])
      const file = await getLocalFile(handle, relativePath)

      if (file) {
        const localURL = fileToURL(file)
        console.debug('[Local Assets] Loaded:', relativePath)
        return localURL
      }
    } catch (error) {
      console.debug('[Local Assets] Error loading file, falling back to remote:', error)
    }

    // Fallback to remote
    return remotePath
  }
}
