// File system crawler for Kenney assets (Node.js only)
import { promises as fs } from 'fs'
import { join, extname, basename, relative } from 'path'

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

export interface CrawlerOptions {
  rootPath: string
  maxDepth?: number
  excludePatterns?: string[]
  includeHidden?: boolean
}

export interface CrawlerStats {
  totalFiles: number
  totalFolders: number
  totalSize: number
  largestFile: { name: string; size: number } | null
  typeDistribution: Record<AssetType, number>
}

const IMAGE_EXTENSIONS = [
  '.png',
  '.jpg',
  '.jpeg',
  '.gif',
  '.bmp',
  '.webp',
  '.svg',
]
const AUDIO_EXTENSIONS = ['.mp3', '.wav', '.ogg', '.m4a', '.aac', '.flac']
const DOCUMENT_EXTENSIONS = ['.txt', '.md', '.html', '.pdf', '.doc', '.docx']
const ARCHIVE_EXTENSIONS = ['.zip', '.rar', '.7z', '.tar', '.gz']
const VECTOR_EXTENSIONS = ['.svg', '.ai', '.eps', '.pdf']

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

/**
 * Crawls a directory structure and builds an asset collection
 */
export async function crawlAssets(
  options: CrawlerOptions
): Promise<AssetCollection> {
  const {
    rootPath,
    maxDepth = 10,
    excludePatterns = [],
    includeHidden = false,
  } = options

  try {
    // Verify root path exists
    await fs.access(rootPath)
    const rootStats = await fs.stat(rootPath)

    if (!rootStats.isDirectory()) {
      throw new Error(`Root path is not a directory: ${rootPath}`)
    }

    const stats: CrawlerStats = {
      totalFiles: 0,
      totalFolders: 0,
      totalSize: 0,
      largestFile: null,
      typeDistribution: {
        image: 0,
        audio: 0,
        document: 0,
        archive: 0,
        vector: 0,
        spritesheet: 0,
        other: 0,
      },
    }

    const categories = await crawlDirectory(
      rootPath,
      rootPath,
      0,
      maxDepth,
      excludePatterns,
      includeHidden,
      stats
    )

    return {
      name: basename(rootPath),
      description: `Asset collection from ${rootPath}`,
      rootPath,
      categories,
      totalFiles: stats.totalFiles,
      totalSize: stats.totalSize,
      lastScanned: new Date(),
    }
  } catch (error) {
    console.error('Error crawling assets:', error)
    throw new Error(
      `Failed to crawl assets: ${error instanceof Error ? error.message : 'Unknown error'}`
    )
  }
}

/**
 * Recursively crawls a directory
 */
async function crawlDirectory(
  dirPath: string,
  rootPath: string,
  currentDepth: number,
  maxDepth: number,
  excludePatterns: string[],
  includeHidden: boolean,
  stats: CrawlerStats
): Promise<AssetFolder[]> {
  if (currentDepth >= maxDepth) {
    return []
  }

  try {
    const items = await fs.readdir(dirPath)
    const result: AssetFolder[] = []

    for (const item of items) {
      // Skip hidden files/folders if not included
      if (!includeHidden && item.startsWith('.')) {
        continue
      }

      // Skip excluded patterns
      if (excludePatterns.some((pattern) => item.includes(pattern))) {
        continue
      }

      const itemPath = join(dirPath, item)
      const itemStats = await fs.stat(itemPath)

      if (itemStats.isDirectory()) {
        stats.totalFolders++

        const children = await crawlDirectory(
          itemPath,
          rootPath,
          currentDepth + 1,
          maxDepth,
          excludePatterns,
          includeHidden,
          stats
        )

        const files = await getFilesInDirectory(
          itemPath,
          rootPath,
          excludePatterns,
          includeHidden,
          stats
        )

        const folderSize = files.reduce((sum, file) => sum + file.size, 0)

        const folder: AssetFolder = {
          name: item,
          path: relative(rootPath, itemPath),
          children: [...children, ...files],
          type: 'folder',
          fileCount: files.length,
          totalSize: folderSize,
        }

        result.push(folder)
      }
    }

    return result
  } catch (error) {
    console.warn(`Error reading directory ${dirPath}:`, error)
    return []
  }
}

/**
 * Gets all files in a directory (non-recursive for immediate files)
 */
async function getFilesInDirectory(
  dirPath: string,
  rootPath: string,
  excludePatterns: string[],
  includeHidden: boolean,
  stats: CrawlerStats
): Promise<AssetFile[]> {
  try {
    const items = await fs.readdir(dirPath)
    const files: AssetFile[] = []

    for (const item of items) {
      if (!includeHidden && item.startsWith('.')) {
        continue
      }

      if (excludePatterns.some((pattern) => item.includes(pattern))) {
        continue
      }

      const itemPath = join(dirPath, item)
      const itemStats = await fs.stat(itemPath)

      if (itemStats.isFile()) {
        stats.totalFiles++

        const extension = extname(item)
        const assetType = getAssetType(extension)
        stats.typeDistribution[assetType]++

        const fileSize = itemStats.size
        stats.totalSize += fileSize

        // Track largest file
        if (!stats.largestFile || fileSize > stats.largestFile.size) {
          stats.largestFile = { name: item, size: fileSize }
        }

        const file: AssetFile = {
          name: item,
          path: relative(rootPath, itemPath),
          size: fileSize,
          extension,
          type: assetType,
          lastModified: itemStats.mtime,
        }

        files.push(file)
      }
    }

    return files
  } catch (error) {
    console.warn(`Error reading files in directory ${dirPath}:`, error)
    return []
  }
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`
}

export function getFileExtension(filename: string): string {
  return extname(filename).toLowerCase()
}
