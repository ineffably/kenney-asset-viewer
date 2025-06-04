// Asset data generator that creates multiple JSON files for better performance
import { promises as fs } from 'fs'
import { join, basename } from 'path'
import { crawlAssets, formatFileSize } from './file-crawler'
import type { AssetCollection, AssetFolder } from './types'

export interface GeneratorOptions {
  sourceDir: string
  outputDir: string
  maxDepth?: number
  excludePatterns?: string[]
}

export interface CategoryMetadata {
  name: string
  slug: string
  fileCount: number
  totalSize: number
  sizeFormatted: string
  subfolders: string[]
  lastUpdated: string
}

export interface AssetIndex {
  name: string
  description: string
  totalFiles: number
  totalSize: string
  categories: CategoryMetadata[]
  generatedAt: string
}

/**
 * Generates multiple JSON files - one per category and an index file
 */
export async function generateAssetData(
  options: GeneratorOptions
): Promise<void> {
  const { sourceDir, outputDir, maxDepth = 3, excludePatterns = [] } = options

  try {
    console.log('🚀 Starting multi-file asset generation...')
    console.log(`📁 Source: ${sourceDir}`)
    console.log(`📄 Output: ${outputDir}`)

    // Ensure output directory exists
    await fs.mkdir(outputDir, { recursive: true })

    // Crawl assets with limited depth for top-level categories
    const collection = await crawlAssets({
      rootPath: sourceDir,
      maxDepth,
      excludePatterns: [
        ...excludePatterns,
        'node_modules',
        '.git',
        '.DS_Store',
        'Thumbs.db',
      ],
      includeHidden: false,
    })

    const categoryFiles: CategoryMetadata[] = []
    let totalProcessed = 0

    // Process each top-level category
    for (const category of collection.categories) {
      const categorySlug = slugify(category.name)
      const categoryFile = `${categorySlug}.json`
      const categoryPath = join(outputDir, categoryFile)

      console.log(`📂 Processing category: ${category.name}`)

      // Create category data
      const categoryData = {
        name: category.name,
        slug: categorySlug,
        path: category.path,
        fileCount: category.fileCount,
        totalSize: category.totalSize,
        sizeFormatted: formatFileSize(category.totalSize),
        children: category.children,
        generatedAt: new Date().toISOString(),
      }

      // Write category file
      await fs.writeFile(categoryPath, JSON.stringify(categoryData, null, 2))

      // Add to index
      categoryFiles.push({
        name: category.name,
        slug: categorySlug,
        fileCount: category.fileCount,
        totalSize: category.totalSize,
        sizeFormatted: formatFileSize(category.totalSize),
        subfolders: category.children
          .filter((child) => 'type' in child && child.type === 'folder')
          .map((child) => child.name),
        lastUpdated: new Date().toISOString(),
      })

      totalProcessed++
      console.log(
        `  ✅ ${category.fileCount} files (${formatFileSize(category.totalSize)})`
      )
    }

    // Generate index file
    const index: AssetIndex = {
      name: collection.name,
      description: `Kenney Game Assets organized into ${categoryFiles.length} categories`,
      totalFiles: collection.totalFiles,
      totalSize: formatFileSize(collection.totalSize),
      categories: categoryFiles.sort((a, b) => b.fileCount - a.fileCount),
      generatedAt: new Date().toISOString(),
    }

    const indexPath = join(outputDir, 'index.json')
    await fs.writeFile(indexPath, JSON.stringify(index, null, 2))

    // Generate a lightweight manifest for quick loading
    const manifest = {
      version: '1.0.0',
      generatedAt: new Date().toISOString(),
      totalCategories: categoryFiles.length,
      totalFiles: collection.totalFiles,
      totalSize: formatFileSize(collection.totalSize),
      categories: categoryFiles.map((cat) => ({
        name: cat.name,
        slug: cat.slug,
        fileCount: cat.fileCount,
        size: cat.sizeFormatted,
      })),
    }

    const manifestPath = join(outputDir, 'manifest.json')
    await fs.writeFile(manifestPath, JSON.stringify(manifest, null, 2))

    console.log('\n✅ Multi-file generation completed!')
    console.log(`📊 Generated ${totalProcessed} category files`)
    console.log(`📝 Index: ${indexPath}`)
    console.log(`📋 Manifest: ${manifestPath}`)
    console.log(
      `💾 Total: ${collection.totalFiles} files (${formatFileSize(collection.totalSize)})`
    )

    console.log('\n🏆 Top categories:')
    categoryFiles.slice(0, 5).forEach((cat, idx) => {
      console.log(`  ${idx + 1}. ${cat.name}: ${cat.fileCount} files`)
    })
  } catch (error) {
    console.error('❌ Error generating asset data:', error)
    throw error
  }
}

/**
 * Convert category name to URL-friendly slug
 */
function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with hyphens
    .replace(/^-+|-+$/g, '') // Remove leading/trailing hyphens
}

/**
 * Get file listing for a category (useful for lazy loading)
 */
export async function getCategoryFileList(
  outputDir: string,
  categorySlug: string
): Promise<any> {
  try {
    const categoryPath = join(outputDir, `${categorySlug}.json`)
    const data = await fs.readFile(categoryPath, 'utf-8')
    return JSON.parse(data)
  } catch (error) {
    console.error(`Error loading category ${categorySlug}:`, error)
    return null
  }
}
