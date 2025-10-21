#!/usr/bin/env tsx
// Generate asset data for Kenney Game Assets v3.1.0

import { promises as fs } from 'fs'
import { join } from 'path'

interface SimpleAssetFile {
  name: string
  path: string
}

interface SimpleAssetCollection {
  name: string
  category: string
  files: SimpleAssetFile[]
}

interface SimpleAssetIndex {
  version: string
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

async function generateSimpleAssetIndex(assetsPath: string, outputDir: string) {
  console.log('🔍 Starting asset indexing for v3.1.0...')
  console.log(`📁 Assets path: ${assetsPath}`)
  console.log(`💾 Output directory: ${outputDir}`)

  // Ensure output directory exists
  await fs.mkdir(outputDir, { recursive: true })

  const index: SimpleAssetIndex = {
    version: '3.1.0',
    totalFolders: 0,
    totalFiles: 0,
    lastGenerated: new Date().toISOString(),
    folders: [],
  }

  try {
    const categories = await fs.readdir(assetsPath, { withFileTypes: true })

    for (const categoryEntry of categories) {
      if (!categoryEntry.isDirectory()) continue

      const categoryPath = join(assetsPath, categoryEntry.name)
      console.log(`📂 Processing category: ${categoryEntry.name}`)

      const assetFolders = await fs.readdir(categoryPath, {
        withFileTypes: true,
      })

      for (const folderEntry of assetFolders) {
        if (!folderEntry.isDirectory()) continue

        const folderPath = join(categoryPath, folderEntry.name)
        const folderName = folderEntry.name

        console.log(`  📁 Processing folder: ${folderName}`)

        // Generate JSON filename (slug format)
        const jsonFileName =
          folderName
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '') + '.json'

        const files = await collectFilesRecursive(folderPath, assetsPath)

        if (files.length > 0) {
          const collection: SimpleAssetCollection = {
            name: folderName,
            category: categoryEntry.name,
            files: files,
          }

          // Write individual collection file
          const collectionPath = join(outputDir, jsonFileName)
          await fs.writeFile(
            collectionPath,
            JSON.stringify(collection, null, 2)
          )

          // Add to index
          index.folders.push({
            name: folderName,
            category: categoryEntry.name,
            fileCount: files.length,
            jsonFile: jsonFileName,
          })

          index.totalFolders++
          index.totalFiles += files.length

          console.log(
            `    ✅ Generated ${jsonFileName} (${files.length} files)`
          )
        }
      }
    }

    // Sort folders by file count (descending)
    index.folders.sort((a, b) => b.fileCount - a.fileCount)

    // Write master index
    const indexPath = join(outputDir, 'simple-index.json')
    await fs.writeFile(indexPath, JSON.stringify(index, null, 2))

    console.log(`\n🎉 Asset indexing complete!`)
    console.log(
      `📊 Generated ${index.totalFolders} collections with ${index.totalFiles.toLocaleString()} total files`
    )
    console.log(`💾 Output: ${outputDir}`)
  } catch (error) {
    console.error('❌ Error during indexing:', error)
    throw error
  }
}

async function collectFilesRecursive(
  dirPath: string,
  rootPath: string
): Promise<SimpleAssetFile[]> {
  const files: SimpleAssetFile[] = []

  try {
    const entries = await fs.readdir(dirPath, { withFileTypes: true })

    for (const entry of entries) {
      const fullPath = join(dirPath, entry.name)

      if (entry.isFile()) {
        files.push({
          name: entry.name,
          path: fullPath
            .replace(rootPath, '')
            .replace(/\\/g, '/')
            .replace(/^\//, ''),
        })
      } else if (entry.isDirectory()) {
        const subFiles = await collectFilesRecursive(fullPath, rootPath)
        files.push(...subFiles)
      }
    }
  } catch (error) {
    console.warn(`⚠️  Could not read directory ${dirPath}:`, error)
  }

  return files
}

async function main() {
  try {
    const rootDir = process.cwd()
    const assetsPath = '/Users/chadneff/git/_assets/itch.io/Kenney Game Assets All-in-1 3.1.0'
    const outputDir = join(rootDir, 'data', '3.1.0')

    console.log('🚀 Starting Kenney Asset Data Generation for v3.1.0')
    console.log('='.repeat(60))

    // Check if assets directory exists
    try {
      await fs.access(assetsPath)
    } catch {
      console.error(`❌ Assets directory not found: ${assetsPath}`)
      console.error(
        '💡 Make sure the Kenney Game Assets All-in-1 3.1.0 directory exists at the specified path'
      )
      process.exit(1)
    }

    await generateSimpleAssetIndex(assetsPath, outputDir)

    console.log('\n✅ Asset data generation for v3.1.0 completed successfully!')
  } catch (error) {
    console.error('❌ Error generating asset data:', error)
    process.exit(1)
  }
}

// Run main function
main()
