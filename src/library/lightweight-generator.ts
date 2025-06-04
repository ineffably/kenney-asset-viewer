// Lightweight asset data generator - processes folders individually
import { promises as fs } from 'fs'
import { join, extname, relative } from 'path'
import { formatFileSize } from './file-crawler'
import { getAssetType, type AssetType } from './types'

export interface FolderSummary {
  name: string
  slug: string
  fileCount: number
  totalSize: number
  sizeFormatted: string
  assetTypes: Record<AssetType, number>
  subfolders: string[]
  sampleFiles: string[]
  lastScanned: string
}

export interface LightweightIndex {
  name: string
  totalFolders: number
  lastGenerated: string
  folders: FolderSummary[]
}

/**
 * Generate lightweight JSON files - one per top-level folder
 */
export async function generateLightweightData(
  sourceDir: string,
  outputDir: string
): Promise<void> {
  try {
    console.log('🚀 Starting lightweight asset generation...')
    console.log(`📁 Source: ${sourceDir}`)
    console.log(`📄 Output: ${outputDir}`)

    // Ensure output directory exists
    await fs.mkdir(outputDir, { recursive: true })

    // Get top-level directories only
    const topLevelItems = await fs.readdir(sourceDir)
    const folders: FolderSummary[] = []

    for (const item of topLevelItems) {
      const itemPath = join(sourceDir, item)
      const stats = await fs.stat(itemPath)

      if (stats.isDirectory()) {
        console.log(`📂 Processing: ${item}`)

        const folderSummary = await processFolderLightweight(
          itemPath,
          item,
          sourceDir
        )

        if (folderSummary) {
          // Save individual folder file
          const slug = slugify(item)
          const folderFile = join(outputDir, `${slug}.json`)
          await fs.writeFile(folderFile, JSON.stringify(folderSummary, null, 2))

          folders.push({
            name: item,
            slug,
            fileCount: folderSummary.fileCount,
            totalSize: folderSummary.totalSize,
            sizeFormatted: folderSummary.sizeFormatted,
            assetTypes: folderSummary.assetTypes,
            subfolders: folderSummary.subfolders,
            sampleFiles: folderSummary.sampleFiles,
            lastScanned: folderSummary.lastScanned,
          })

          console.log(
            `  ✅ ${folderSummary.fileCount} files (${folderSummary.sizeFormatted})`
          )
        }
      }
    }

    // Create index file
    const index: LightweightIndex = {
      name: 'Kenney Game Assets',
      totalFolders: folders.length,
      lastGenerated: new Date().toISOString(),
      folders: folders.sort((a, b) => b.fileCount - a.fileCount),
    }

    const indexPath = join(outputDir, 'index.json')
    await fs.writeFile(indexPath, JSON.stringify(index, null, 2))

    console.log('\n✅ Lightweight generation completed!')
    console.log(`📊 Generated ${folders.length} folder files`)
    console.log(`📝 Index: ${indexPath}`)

    console.log('\n🏆 Top folders by file count:')
    folders.slice(0, 5).forEach((folder, idx) => {
      console.log(`  ${idx + 1}. ${folder.name}: ${folder.fileCount} files`)
    })
  } catch (error) {
    console.error('❌ Error in lightweight generation:', error)
    throw error
  }
}

/**
 * Process a single folder with lightweight scanning
 */
async function processFolderLightweight(
  folderPath: string,
  folderName: string,
  rootPath: string
): Promise<FolderSummary | null> {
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
    const subfolders: string[] = []
    const sampleFiles: string[] = []

    // Recursive function to count files and get samples
    async function scanDirectory(dirPath: string, depth = 0): Promise<void> {
      if (depth > 3) return // Limit depth to avoid infinite recursion

      const items = await fs.readdir(dirPath)

      for (const item of items) {
        const itemPath = join(dirPath, item)
        const stats = await fs.stat(itemPath)

        if (stats.isDirectory()) {
          if (depth === 0) {
            subfolders.push(item)
          }
          await scanDirectory(itemPath, depth + 1)
        } else if (stats.isFile()) {
          fileCount++
          totalSize += stats.size

          const ext = extname(item)
          const assetType = getAssetType(ext)
          assetTypes[assetType]++

          // Collect sample files (max 10)
          if (sampleFiles.length < 10) {
            sampleFiles.push(relative(rootPath, itemPath))
          }
        }
      }
    }

    await scanDirectory(folderPath)

    return {
      name: folderName,
      slug: slugify(folderName),
      fileCount,
      totalSize,
      sizeFormatted: formatFileSize(totalSize),
      assetTypes,
      subfolders: subfolders.sort(),
      sampleFiles: sampleFiles.sort(),
      lastScanned: new Date().toISOString(),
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
