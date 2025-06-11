/**
 * Environment Context Manager
 * Handles switching between HTTP server and file:// protocol contexts
 */

export interface EnvironmentContext {
  mode: 'http-server' | 'file-embedded'
  protocol: string
  canOpenFiles: boolean
  hasEmbeddedData: boolean
}

export interface AssetUrlContext {
  getAssetUrl: (assetPath: string) => string
  openInExplorer: (filePath: string) => void
  canPreviewFile: (filePath: string) => boolean
}

/**
 * Detects the current runtime environment
 */
export const detectEnvironment = (): EnvironmentContext => {
  if (typeof window === 'undefined') {
    return {
      mode: 'http-server',
      protocol: 'http:',
      canOpenFiles: false,
      hasEmbeddedData: false
    }
  }

  const protocol = window.location.protocol
  const hasEmbeddedData = !!(window as any).__EMBEDDED_DATA__
  const isFileProtocol = protocol === 'file:'
  const isHttpProtocol = protocol.startsWith('http')

  // Determine mode based on protocol and data availability
  let mode: 'http-server' | 'file-embedded'
  if (isFileProtocol || hasEmbeddedData) {
    mode = 'file-embedded'
  } else {
    mode = 'http-server'
  }

  // File opening capability depends on environment
  const canOpenFiles = isFileProtocol && !isHttpProtocol

  return {
    mode,
    protocol,
    canOpenFiles,
    hasEmbeddedData
  }
}

/**
 * Creates asset URL context based on environment
 */
export const createAssetUrlContext = (env: EnvironmentContext): AssetUrlContext => {
  const getAssetUrl = (assetPath: string): string => {
    if (env.mode === 'file-embedded') {
      // For embedded/file mode, use relative paths
      const cleanPath = assetPath.startsWith('/') ? assetPath.slice(1) : assetPath
      return `./${cleanPath}`
    } else {
      // For HTTP server mode, use /assets/ endpoint
      return `/assets/${assetPath}`
    }
  }

  const openInExplorer = (filePath: string): void => {
    if (env.mode === 'file-embedded' && env.canOpenFiles) {
      // In file:// mode, try to open the actual file
      try {
        const fullPath = filePath.replace(/\//g, '\\')
        window.open(`file:///${fullPath}`, '_blank')
      } catch (error) {
        console.warn('Failed to open file directly:', error)
        copyToClipboard(filePath)
      }
    } else {
      // In HTTP server mode or when file access is restricted, use clipboard
      copyToClipboard(filePath)
    }
  }

  const copyToClipboard = (filePath: string): void => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(filePath).then(() => {
        // We'll let the UI component handle the notification
        console.log(`[CLIPBOARD] Copied to clipboard: ${filePath}`)
      }).catch(() => {
        console.warn(`[CLIPBOARD] Failed to copy: ${filePath}`)
      })
    } else {
      console.warn(`[CLIPBOARD] Clipboard API not available: ${filePath}`)
    }
  }

  const canPreviewFile = (filePath: string): boolean => {
    // In HTTP server mode, we can preview files served by the server
    // In file mode, we can preview files with relative paths
    const extension = filePath.toLowerCase().split('.').pop() || ''
    const supportedExtensions = [
      'png', 'jpg', 'jpeg', 'gif', 'svg', 'webp', 'bmp', 'tiff',
      'glb', 'gltf', 'obj', 'fbx', 'stl',
      'mp3', 'wav', 'ogg', 'flac', 'aac', 'm4a',
      'mp4', 'webm', 'avi', 'mov', 'mkv'
    ]
    return supportedExtensions.includes(extension)
  }

  return {
    getAssetUrl,
    openInExplorer,
    canPreviewFile
  }
}

/**
 * Global environment context instance
 */
export const environmentContext = detectEnvironment()
export const assetUrlContext = createAssetUrlContext(environmentContext)

/**
 * Debug helper to log current environment
 */
export const logEnvironmentInfo = (): void => {
  console.log('🌍 Environment Context:', {
    mode: environmentContext.mode,
    protocol: environmentContext.protocol,
    canOpenFiles: environmentContext.canOpenFiles,
    hasEmbeddedData: environmentContext.hasEmbeddedData,
    location: typeof window !== 'undefined' ? window.location.href : 'server-side'
  })
}

/**
 * Legacy compatibility - maintains existing API
 */
export const isEmbeddedMode = (): boolean => {
  return environmentContext.mode === 'file-embedded'
}

export const getAssetBasePath = (): string => {
  if (environmentContext.mode === 'file-embedded') {
    return '.'
  }
  return '/assets'
}

export const getAssetUrl = (assetPath: string): string => {
  return assetUrlContext.getAssetUrl(assetPath)
}