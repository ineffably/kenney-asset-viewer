// Web-compatible type definitions for the Kenney Asset Viewer

// Simple interfaces for web components (loaded from JSON)
export interface AssetFile {
  name: string
  path: string
}

export interface AssetCollection {
  name: string
  category: string
  files: AssetFile[]
}

export interface AssetIndex {
  totalFolders: number
  totalFiles: number
  lastGenerated: string
  folders: Array<{
    name: string
    category: string
    fileCount: number
    jsonFile: string
  }>
}

// Constants for file type detection (web-compatible)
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

export function isImageFile(filename: string): boolean {
  if (!filename || typeof filename !== 'string') {
    return false
  }
  const ext = filename.split('.').pop()?.toLowerCase()
  return ext ? IMAGE_EXTENSIONS.includes(`.${ext}`) : false
}

export function isAudioFile(filename: string): boolean {
  if (!filename || typeof filename !== 'string') {
    return false
  }
  const ext = filename.split('.').pop()?.toLowerCase()
  return ext ? AUDIO_EXTENSIONS.includes(`.${ext}`) : false
}
