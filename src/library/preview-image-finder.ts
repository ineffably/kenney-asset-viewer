import { getAssetUrl } from './asset-path-utils'

export interface PreviewImage {
  name: string
  path: string
  type: 'preview' | 'sample'
}

export const findPreviewImages = (
  files: Array<{ name: string; path: string }>
): PreviewImage[] => {
  const previewImages: PreviewImage[] = []

  // Look for ALL images in the root of the collection
  // These would be files directly in the collection folder, not in subdirectories
  // For paths like "2D assets/Abstract Platformer/Preview.png", we want to find files
  // that don't have additional subdirectories after the collection folder
  const rootFiles = files.filter((file) => {
    const pathParts = file.path.split('/')
    // Root files should have exactly 3 parts: category/collection/filename
    // e.g., "2D assets/Abstract Platformer/Preview.png"
    return pathParts.length === 3
  })

  for (const file of rootFiles) {
    const fileName = file.name.toLowerCase()
    const isImage = /\.(png|jpg|jpeg|gif|webp|bmp)$/i.test(fileName)

    if (isImage) {
      // Determine type based on filename
      let type: 'preview' | 'sample' = 'preview' // default type

      if (fileName.includes('preview')) {
        type = 'preview'
      } else if (fileName.includes('sample')) {
        type = 'sample'
      }

      previewImages.push({
        name: file.name,
        path: file.path,
        type: type,
      })
    }
  }

  // Sort by type preference (preview first, then sample, then others)
  previewImages.sort((a, b) => {
    if (a.type === 'preview' && b.type === 'sample') return -1
    if (a.type === 'sample' && b.type === 'preview') return 1
    return a.name.localeCompare(b.name)
  })

  return previewImages
}

export const getPreviewImageUrl = (imagePath: string): string => {
  return getAssetUrl(imagePath)
}
