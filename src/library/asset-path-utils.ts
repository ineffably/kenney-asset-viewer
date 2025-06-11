/**
 * Utility functions for handling asset paths in both development and release modes
 * @deprecated Use environment-context.ts for new implementations
 */

import { 
  isEmbeddedMode as newIsEmbeddedMode, 
  getAssetBasePath as newGetAssetBasePath, 
  getAssetUrl as newGetAssetUrl 
} from './environment-context'

/**
 * @deprecated Use environment-context.ts detectEnvironment() instead
 */
export const isEmbeddedMode = (): boolean => {
  return newIsEmbeddedMode()
}

/**
 * @deprecated Use environment-context.ts createAssetUrlContext() instead
 */
export const getAssetBasePath = (): string => {
  return newGetAssetBasePath()
}

/**
 * @deprecated Use environment-context.ts createAssetUrlContext() instead
 */
export const getAssetUrl = (assetPath: string): string => {
  return newGetAssetUrl(assetPath)
}

/**
 * Legacy function for backward compatibility
 * @deprecated Use getAssetUrl instead
 */
export const getPreviewImageUrl = (imagePath: string): string => {
  return getAssetUrl(imagePath)
}