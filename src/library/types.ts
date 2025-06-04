// Asset type definitions for the Kenney Asset Viewer

export interface AssetFile {
  name: string
  path: string
  size: number
  extension: string
  type: AssetType
  lastModified: Date
}

export interface AssetFolder {
  name: string
  path: string
  children: (AssetFile | AssetFolder)[]
  type: 'folder'
  fileCount: number
  totalSize: number
}

export interface AssetCollection {
  name: string
  description?: string
  rootPath: string
  categories: AssetFolder[]
  totalFiles: number
  totalSize: number
  lastScanned: Date
}

export const ASSET_TYPES = {
  IMAGE: 'image',
  AUDIO: 'audio',
  DOCUMENT: 'document',
  ARCHIVE: 'archive',
  VECTOR: 'vector',
  SPRITESHEET: 'spritesheet',
  OTHER: 'other',
} as const

export type AssetType = (typeof ASSET_TYPES)[keyof typeof ASSET_TYPES]

export const IMAGE_EXTENSIONS = [
  '.png',
  '.jpg',
  '.jpeg',
  '.gif',
  '.bmp',
  '.webp',
  '.svg',
]
export const AUDIO_EXTENSIONS = [
  '.mp3',
  '.wav',
  '.ogg',
  '.m4a',
  '.aac',
  '.flac',
]
export const DOCUMENT_EXTENSIONS = [
  '.txt',
  '.md',
  '.html',
  '.pdf',
  '.doc',
  '.docx',
]
export const ARCHIVE_EXTENSIONS = ['.zip', '.rar', '.7z', '.tar', '.gz']
export const VECTOR_EXTENSIONS = ['.svg', '.ai', '.eps', '.pdf']

export function getAssetType(extension: string): AssetType {
  const ext = extension.toLowerCase()

  if (IMAGE_EXTENSIONS.includes(ext)) {
    return ASSET_TYPES.IMAGE
  }
  if (AUDIO_EXTENSIONS.includes(ext)) {
    return ASSET_TYPES.AUDIO
  }
  if (DOCUMENT_EXTENSIONS.includes(ext)) {
    return ASSET_TYPES.DOCUMENT
  }
  if (ARCHIVE_EXTENSIONS.includes(ext)) {
    return ASSET_TYPES.ARCHIVE
  }
  if (VECTOR_EXTENSIONS.includes(ext)) {
    return ASSET_TYPES.VECTOR
  }

  return ASSET_TYPES.OTHER
}
