/**
 * Utility functions for handling asset paths in both development and release modes
 */

/**
 * Determines if we're running in embedded/release mode (file:// protocol)
 */
export const isEmbeddedMode = (): boolean => {
  if (typeof window === 'undefined') return false
  
  const hasEmbeddedData = !!window.__EMBEDDED_DATA__
  const isFileProtocol = window.location.protocol === 'file:'
  
  // Consider it embedded mode if we have embedded data OR if we're on file:// protocol
  return hasEmbeddedData || isFileProtocol
}

/**
 * Gets the base path for assets based on the current runtime mode
 */
export const getAssetBasePath = (): string => {
  if (isEmbeddedMode()) {
    // In embedded mode, the HTML file is placed in the root of the Kenney assets directory
    // So assets are relative to the current directory (where the HTML file is located)
    return '.'
  }
  
  // In development/server mode, use the /assets/ endpoint
  return '/assets'
}

/**
 * Converts an asset path to the appropriate URL for the current runtime mode
 */
export const getAssetUrl = (assetPath: string): string => {
  const basePath = getAssetBasePath()
  
  if (isEmbeddedMode()) {
    // For file:// protocol, we need to construct proper relative paths
    // Remove leading slash if present and construct relative path
    const cleanPath = assetPath.startsWith('/') ? assetPath.slice(1) : assetPath
    return `${basePath}/${cleanPath}`
  }
  
  // For server mode, use the standard /assets/ prefix
  return `${basePath}/${assetPath}`
}

/**
 * Legacy function for backward compatibility
 * @deprecated Use getAssetUrl instead
 */
export const getPreviewImageUrl = (imagePath: string): string => {
  return getAssetUrl(imagePath)
}