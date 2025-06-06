/* Navigation Utilities for Wouter Routing */

/**
 * Convert collection name to URL-safe slug
 * Examples:
 * "Animal Pack" -> "animal-pack"
 * "UI Pack: Space Expansion" -> "ui-pack-space-expansion"
 * "3D Kit: Furniture" -> "3d-kit-furniture"
 */
export const createCollectionSlug = (collectionName: string): string => {
  return collectionName
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '') // Remove special characters except spaces and hyphens
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
    .replace(/^-|-$/g, '') // Remove leading/trailing hyphens
}

/**
 * Convert JSON filename to collection slug
 * Examples:
 * "animal-pack.json" -> "animal-pack"
 * "ui-pack-space-expansion.json" -> "ui-pack-space-expansion"
 */
export const jsonFileToSlug = (jsonFile: string): string => {
  return jsonFile.replace('.json', '')
}

/**
 * Convert collection slug back to JSON filename
 * Examples:
 * "animal-pack" -> "animal-pack.json"
 */
export const slugToJsonFile = (slug: string): string => {
  return `${slug}.json`
}

/**
 * Generate collection URL
 */
export const getCollectionUrl = (collectionName: string): string => {
  const slug = createCollectionSlug(collectionName)
  return `/collection/${slug}`
}

/**
 * Generate preview URL (for future use)
 */
export const getPreviewUrl = (collectionName: string): string => {
  const slug = createCollectionSlug(collectionName)
  return `/preview/${slug}`
}

/**
 * Parse collection slug from URL
 */
export const parseCollectionSlug = (url: string): string | null => {
  const match = url.match(/^#?\/collection\/(.+)$/)
  return match ? match[1] : null
}

/**
 * Parse preview slug from URL
 */
export const parsePreviewSlug = (url: string): string | null => {
  const match = url.match(/^#?\/preview\/(.+)$/)
  return match ? match[1] : null
}

/**
 * Navigation helper to go to collection
 */
export const navigateToCollection = (collectionName: string): void => {
  const slug = createCollectionSlug(collectionName)
  window.location.hash = `/collection/${slug}`
}

/**
 * Navigation helper to go to home
 */
export const navigateToHome = (): void => {
  window.location.hash = '/'
}

/**
 * Check if current URL is home
 */
export const isHomeRoute = (location: string): boolean => {
  return location === '/' || location === ''
}

/**
 * Check if current URL is a collection route
 */
export const isCollectionRoute = (location: string): boolean => {
  return /^\/collection\/.+/.test(location)
}
