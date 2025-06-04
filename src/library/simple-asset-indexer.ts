// Simple asset indexer - just name and path for each file
import { promises as fs } from 'fs'
import { join, relative } from 'path'

export interface SimpleAssetFile {
  name: string
  path: string
}

export interface SimpleAssetFolder {
  name: string
  category: string
  files: SimpleAssetFile[]
  totalFiles: number
  lastScanned: string
}

export interface SimpleAssetIndex {
  totalFolders: number
  totalFiles: number
  lastGenerated: string
  folders: {
    name: string
    category: string
    fileCount: number
    jsonFile: string
  }[]
}

/**
 * Generate simple JSON files - just name and path for each asset
 */
export async function generateSimpleAssetIndex(
  sourceDir: string,
  outputDir: string
): Promise<void> {
  try {
    console.log('🚀 Starting simple asset indexing...')
    console.log(`📁 Source: ${sourceDir}`)
    console.log(`📄 Output: ${outputDir}`)

    await fs.mkdir(outputDir, { recursive: true })

    const categories = await fs.readdir(sourceDir, { withFileTypes: true })
    const allFolders: any[] = []
    let totalFilesProcessed = 0

    for (const categoryEntry of categories) {
      if (!categoryEntry.isDirectory()) continue

      const categoryName = categoryEntry.name
      const categoryPath = join(sourceDir, categoryName)

      console.log(`\n📂 ${categoryName}`)
      
      const folders = await fs.readdir(categoryPath, { withFileTypes: true })

      for (const folderEntry of folders) {
        if (!folderEntry.isDirectory()) continue

        const folderName = folderEntry.name
        const folderPath = join(categoryPath, folderName)

        const folderSlug = slugify(folderName)
        const jsonFile = `${folderSlug}.json`
        const jsonPath = join(outputDir, jsonFile)

        console.log(`  📁 ${folderName}`)

        // Simple scan - just get file names and paths
        const files = await scanFolderSimple(folderPath, sourceDir)
        
        const folderData: SimpleAssetFolder = {
          name: folderName,
          category: categoryName,
          files: files.sort((a, b) => a.name.localeCompare(b.name)),
          totalFiles: files.length,
          lastScanned: new Date().toISOString(),
        }

        await fs.writeFile(jsonPath, JSON.stringify(folderData, null, 2))

        allFolders.push({
          name: folderName,
          category: categoryName,
          fileCount: files.length,
          jsonFile,
        })

        totalFilesProcessed += files.length
        console.log(`    ✅ ${files.length} files`)
      }
    }

    // Generate simple index
    const index: SimpleAssetIndex = {
      totalFolders: allFolders.length,
      totalFiles: totalFilesProcessed,
      lastGenerated: new Date().toISOString(),
      folders: allFolders.sort((a, b) => b.fileCount - a.fileCount),
    }

    const indexPath = join(outputDir, 'simple-index.json')
    await fs.writeFile(indexPath, JSON.stringify(index, null, 2))

    console.log('\n✅ Simple indexing completed!')
    console.log(`📁 ${allFolders.length} folders`)
    console.log(`📄 ${totalFilesProcessed} total files`)
    console.log(`📝 Index: ${indexPath}`)

  } catch (error) {
    console.error('❌ Error in simple indexing:', error)
    throw error
  }
}

/**
 * Simple folder scan - just get file names and paths (no stat calls!)
 */
async function scanFolderSimple(
  folderPath: string,
  rootPath: string
): Promise<SimpleAssetFile[]> {
  const files: SimpleAssetFile[] = []

  async function scan(dirPath: string): Promise<void> {
    try {
      const items = await fs.readdir(dirPath, { withFileTypes: true })

      for (const item of items) {
        const itemPath = join(dirPath, item.name)

        if (item.isDirectory()) {
          await scan(itemPath) // Recursive
        } else if (item.isFile()) {
          files.push({
            name: item.name,
            path: relative(rootPath, itemPath),
          })
        }
      }
    } catch (error) {
      // Skip directories we can't read
      console.warn(`Could not read directory: ${dirPath}`)
    }
  }

  await scan(folderPath)
  return files
}

/**
 * Convert text to URL-friendly slug
 */
function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
} 