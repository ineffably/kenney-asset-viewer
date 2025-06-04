// File system crawler for Kenney assets
import { promises as fs } from 'fs'
import { join, extname, basename, relative } from 'path'
import {
  AssetFile,
  AssetFolder,
  AssetCollection,
  getAssetType,
  type AssetType,
} from './types'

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
        stats.totalSize += itemStats.size

        if (!stats.largestFile || itemStats.size > stats.largestFile.size) {
          stats.largestFile = { name: item, size: itemStats.size }
        }

        const file: AssetFile = {
          name: item,
          path: relative(rootPath, itemPath),
          size: itemStats.size,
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

/**
 * Utility function to format file sizes
 */
export function formatFileSize(bytes: number): string {
  const units = ['B', 'KB', 'MB', 'GB', 'TB']
  let size = bytes
  let unitIndex = 0

  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024
    unitIndex++
  }

  return `${size.toFixed(1)} ${units[unitIndex]}`
}

/**
 * Utility function to get file extension without dot
 */
export function getFileExtension(filename: string): string {
  return extname(filename).toLowerCase().slice(1)
}
