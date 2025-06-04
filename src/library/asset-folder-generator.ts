// Asset folder generator - one JSON file per asset folder with caching
import { promises as fs } from 'fs'
import { join, extname, relative, basename } from 'path'
import { formatFileSize } from './file-crawler'
import { getAssetType, type AssetType } from './types'

export interface AssetFolderData {
  name: string
  slug: string
  category: string
  path: string
  fileCount: number
  totalSize: number
  sizeFormatted: string
  assetTypes: Record<AssetType, number>
  files: AssetFileInfo[]
  subfolders: string[]
  lastScanned: string
  version: string
}

export interface AssetFileInfo {
  name: string
  path: string
  size: number
  sizeFormatted: string
  extension: string
  type: AssetType
  lastModified: string
}

export interface AssetFolderIndex {
  name: string
  totalFolders: number
  lastGenerated: string
  categories: {
    name: string
    slug: string
    folderCount: number
    folders: {
      name: string
      slug: string
      fileCount: number
      size: string
      jsonFile: string
    }[]
  }[]
}

const CACHE_VERSION = '1.0.0'

/**
 * Generate JSON files for individual asset folders with caching
 */
export async function generateAssetFolderData(
  sourceDir: string,
  outputDir: string
): Promise<void> {
  try {
    console.log('🚀 Starting asset-folder-level generation...')
    console.log(`📁 Source: ${sourceDir}`)
    console.log(`📄 Output: ${outputDir}`)

    // Ensure output directory exists
    await fs.mkdir(outputDir, { recursive: true })

    const categories = await fs.readdir(sourceDir)
    const categoryData: any[] = []
    let totalProcessed = 0

    for (const categoryName of categories) {
      const categoryPath = join(sourceDir, categoryName)
      const categoryStats = await fs.stat(categoryPath)

      if (!categoryStats.isDirectory()) continue

      console.log(`\n📂 Processing category: ${categoryName}`)

      const folders = await fs.readdir(categoryPath)
      const categoryFolders: any[] = []

      for (const folderName of folders) {
        const folderPath = join(categoryPath, folderName)
        const folderStats = await fs.stat(folderPath)

        if (!folderStats.isDirectory()) continue

        const folderSlug = slugify(folderName)
        const jsonFile = `${folderSlug}.json`
        const jsonPath = join(outputDir, jsonFile)

        // Check if we need to process this folder (caching)
        const shouldProcess = await shouldProcessFolder(
          folderPath,
          jsonPath,
          folderStats.mtime
        )

        if (shouldProcess) {
          console.log(`  📁 Processing: ${folderName}`)

          const folderData = await processAssetFolder(
            folderPath,
            folderName,
            categoryName,
            sourceDir
          )

          if (folderData) {
            await fs.writeFile(jsonPath, JSON.stringify(folderData, null, 2))

            categoryFolders.push({
              name: folderName,
              slug: folderSlug,
              fileCount: folderData.fileCount,
              size: folderData.sizeFormatted,
              jsonFile,
            })

            totalProcessed++
            console.log(
              `    ✅ ${folderData.fileCount} files (${folderData.sizeFormatted})`
            )
          }
        } else {
          // Load existing data for index
          try {
            const existingData = JSON.parse(
              await fs.readFile(jsonPath, 'utf-8')
            )
            categoryFolders.push({
              name: folderName,
              slug: folderSlug,
              fileCount: existingData.fileCount,
              size: existingData.sizeFormatted,
              jsonFile,
            })
            console.log(`  ⚡ Cached: ${folderName}`)
          } catch (error) {
            console.warn(
              `  ⚠️  Cache read failed for ${folderName}, will reprocess`
            )
            // If cache read fails, process it
            const folderData = await processAssetFolder(
              folderPath,
              folderName,
              categoryName,
              sourceDir
            )
            if (folderData) {
              await fs.writeFile(jsonPath, JSON.stringify(folderData, null, 2))
              categoryFolders.push({
                name: folderName,
                slug: folderSlug,
                fileCount: folderData.fileCount,
                size: folderData.sizeFormatted,
                jsonFile,
              })
              totalProcessed++
            }
          }
        }
      }

      if (categoryFolders.length > 0) {
        categoryData.push({
          name: categoryName,
          slug: slugify(categoryName),
          folderCount: categoryFolders.length,
          folders: categoryFolders.sort((a, b) => b.fileCount - a.fileCount),
        })
      }
    }

    // Generate index file
    const index: AssetFolderIndex = {
      name: 'Kenney Game Assets',
      totalFolders: categoryData.reduce((sum, cat) => sum + cat.folderCount, 0),
      lastGenerated: new Date().toISOString(),
      categories: categoryData.sort((a, b) => b.folderCount - a.folderCount),
    }

    const indexPath = join(outputDir, 'asset-folders-index.json')
    await fs.writeFile(indexPath, JSON.stringify(index, null, 2))

    console.log('\n✅ Asset-folder generation completed!')
    console.log(`📊 Processed ${totalProcessed} new/updated folders`)
    console.log(`📁 Total folders: ${index.totalFolders}`)
    console.log(`📝 Index: ${indexPath}`)

    console.log('\n🏆 Top categories by folder count:')
    categoryData.slice(0, 5).forEach((cat, idx) => {
      console.log(`  ${idx + 1}. ${cat.name}: ${cat.folderCount} folders`)
    })
  } catch (error) {
    console.error('❌ Error in asset-folder generation:', error)
    throw error
  }
}

/**
 * Check if a folder needs to be processed (cache check)
 */
async function shouldProcessFolder(
  folderPath: string,
  jsonPath: string,
  folderMtime: Date
): Promise<boolean> {
  try {
    const jsonStats = await fs.stat(jsonPath)
    const existingData = JSON.parse(await fs.readFile(jsonPath, 'utf-8'))

    // Check version compatibility
    if (existingData.version !== CACHE_VERSION) {
      return true
    }

    // Check if folder was modified after JSON was created
    return folderMtime > jsonStats.mtime
  } catch (error) {
    // JSON doesn't exist or is corrupted, need to process
    return true
  }
}

/**
 * Process a single asset folder
 */
async function processAssetFolder(
  folderPath: string,
  folderName: string,
  categoryName: string,
  rootPath: string
): Promise<AssetFolderData | null> {
  try {
    let fileCount = 0
    let totalSize = 0
    const assetTypes: Record<AssetType, number> = {
      image: 0,
      audio: 0,
      document: 0,
      archive: 0,
      vector: 0,
      spritesheet: 0,
      other: 0,
    }
    const files: AssetFileInfo[] = []
    const subfolders: string[] = []

    async function scanFolder(dirPath: string, depth = 0): Promise<void> {
      if (depth > 10) return // Prevent infinite recursion

      const items = await fs.readdir(dirPath)

      for (const item of items) {
        const itemPath = join(dirPath, item)
        const stats = await fs.stat(itemPath)

        if (stats.isDirectory()) {
          if (depth === 0) {
            subfolders.push(item)
          }
          await scanFolder(itemPath, depth + 1)
        } else if (stats.isFile()) {
          fileCount++
          totalSize += stats.size

          const ext = extname(item)
          const assetType = getAssetType(ext)
          assetTypes[assetType]++

          files.push({
            name: item,
            path: relative(rootPath, itemPath),
            size: stats.size,
            sizeFormatted: formatFileSize(stats.size),
            extension: ext,
            type: assetType,
            lastModified: stats.mtime.toISOString(),
          })
        }
      }
    }

    await scanFolder(folderPath)

    return {
      name: folderName,
      slug: slugify(folderName),
      category: categoryName,
      path: relative(rootPath, folderPath),
      fileCount,
      totalSize,
      sizeFormatted: formatFileSize(totalSize),
      assetTypes,
      files: files.sort((a, b) => a.name.localeCompare(b.name)),
      subfolders: subfolders.sort(),
      lastScanned: new Date().toISOString(),
      version: CACHE_VERSION,
    }
  } catch (error) {
    console.warn(`⚠️  Error processing folder ${folderName}:`, error)
    return null
  }
}

/**
 * Convert text to URL-friendly slug
 */
function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with hyphens
    .replace(/^-+|-+$/g, '') // Remove leading/trailing hyphens
}
