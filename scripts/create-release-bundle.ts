#!/usr/bin/env tsx

/**
 * Script to create a complete release bundle for the Kenney Asset Viewer
 * This creates a self-contained distribution package with:
 * - kenney-asset-viewer-v3.0.0.html (single file with embedded data)
 * - kenney-game-assets-all-in-1-3.0.0/ (asset directory)
 * - Packaged as kenney-assets-v3.0.0.zip
 */

import fs from 'fs'
import path from 'path'
import { execSync } from 'child_process'

const __dirname = path.dirname(new URL(import.meta.url).pathname)
const projectRoot = path.resolve(__dirname, '..')

// Version configuration
const KENNEY_VERSION = '3.0.0'
const VITE_RELEASE_DIR = path.join(projectRoot, 'release')
const FINAL_RELEASE_DIR = path.join(projectRoot, 'release')
const ASSETS_DIR = path.join(projectRoot, `kenney-game-assets-all-in-1-${KENNEY_VERSION}`)

console.log('🚀 Creating Kenney Asset Viewer Release Bundle')
console.log(`📦 Version: ${KENNEY_VERSION}`)
console.log(`📁 Release Directory: ${FINAL_RELEASE_DIR}`)

// Step 1: Clean previous builds
console.log('\n🧹 Cleaning previous builds...')
if (fs.existsSync(VITE_RELEASE_DIR)) {
  fs.rmSync(VITE_RELEASE_DIR, { recursive: true, force: true })
}

// Step 2: Generate asset data
console.log('\n📊 Generating asset data...')
try {
  execSync('npm run generate-assets', { 
    cwd: projectRoot, 
    stdio: 'inherit' 
  })
  console.log('✅ Asset data generated successfully')
} catch (error) {
  console.error('❌ Failed to generate asset data:', error)
  process.exit(1)
}

// Step 3: Build release version
console.log('\n🔨 Building release version with embedded data...')
try {
  execSync('BUILD_MODE=release npm run build', { 
    cwd: projectRoot, 
    stdio: 'inherit',
    env: { ...process.env, BUILD_MODE: 'release' }
  })
  console.log('✅ Release build completed successfully')
} catch (error) {
  console.error('❌ Failed to build release version:', error)
  process.exit(1)
}

// Step 4: Ensure release directory exists and copy HTML file
console.log('\n📁 Ensuring release directory exists...')
fs.mkdirSync(FINAL_RELEASE_DIR, { recursive: true })

// Step 5: Copy the HTML file to release directory
console.log('📄 Copying HTML file to release directory...')
const htmlFiles = fs.readdirSync(VITE_RELEASE_DIR).filter(f => f.endsWith('.html'))
if (htmlFiles.length === 0) {
  console.error('❌ No HTML file found in Vite release directory')
  process.exit(1)
}

const htmlFile = htmlFiles[0] // Should be kenney-asset-viewer-v3.0.0.html or index.html
const sourcePath = path.join(VITE_RELEASE_DIR, htmlFile)
const targetPath = path.join(FINAL_RELEASE_DIR, `kenney-asset-viewer-v${KENNEY_VERSION}.html`)

fs.copyFileSync(sourcePath, targetPath)
console.log(`✅ Copied ${htmlFile} to release directory`)

// Step 6: Create README for the release
console.log('📝 Creating README...')
const readmeContent = `# Kenney Asset Viewer v${KENNEY_VERSION}

## Installation Instructions

1. Download \`kenney-asset-viewer-v${KENNEY_VERSION}.html\`
2. Place the HTML file in the root of your Kenney assets directory:
   \`\`\`
   kenney-game-assets-all-in-1-${KENNEY_VERSION}/
   ├── kenney-asset-viewer-v${KENNEY_VERSION}.html  ← Place here
   ├── 2D assets/
   ├── 3D assets/
   ├── Audio/
   └── ... (other asset folders)
   \`\`\`
3. Double-click the HTML file to open the asset viewer
4. No internet connection or web server required!

## Features

- Browse ${await getAssetStats()} game asset collections
- Search and filter assets by category
- Preview images, 3D models, audio, and video files
- Dark/light theme toggle
- Responsive design for all screen sizes

## System Requirements

- Modern web browser (Chrome, Firefox, Safari, Edge)
- No internet connection required
- No web server required

## Note

This is a self-contained offline viewer. The asset data is embedded directly in the HTML file for maximum portability.

Generated on: ${new Date().toISOString()}
Kenney Assets Version: ${KENNEY_VERSION}
`

fs.writeFileSync(path.join(FINAL_RELEASE_DIR, 'README.md'), readmeContent)
console.log('✅ README.md created')

// Step 7: Auto-copy to Kenney assets directory if present
console.log('\n🔄 Checking for Kenney assets directory...')
if (fs.existsSync(ASSETS_DIR)) {
  const targetHtmlPath = path.join(ASSETS_DIR, `kenney-asset-viewer-v${KENNEY_VERSION}.html`)
  fs.copyFileSync(targetPath, targetHtmlPath)
  console.log(`✅ Copied HTML file to ${ASSETS_DIR}`)
  console.log(`🎯 Ready to test: Double-click kenney-asset-viewer-v${KENNEY_VERSION}.html in the assets directory`)
} else {
  console.log(`ℹ️  Kenney assets directory not found at ${ASSETS_DIR}`)
  console.log(`ℹ️  You can manually copy the HTML file to your assets directory when ready`)
}

// Step 8: Get file information
console.log('\n📊 Release Information:')
const htmlStats = fs.statSync(targetPath)
const assetStats = getAssetDirectoryStats(ASSETS_DIR)

console.log(`📄 HTML file size: ${formatBytes(htmlStats.size)}`)
if (assetStats) {
  console.log(`📁 Target asset directory: ${ASSETS_DIR}`)
  console.log(`📊 Asset collections: ${assetStats.collections}`)
  console.log(`📊 Total asset files: ${assetStats.files}`)
  console.log(`📁 Asset directory size: ${formatBytes(assetStats.totalSize)}`)
}

console.log(`\n✅ Release created successfully!`)
console.log(`📁 Location: ${FINAL_RELEASE_DIR}`)
console.log(`\n🎯 To use:`)
console.log(`   1. Place kenney-asset-viewer-v${KENNEY_VERSION}.html in the root of your kenney-game-assets-all-in-1-${KENNEY_VERSION}/ directory`)
console.log(`   2. Double-click the HTML file to open the asset viewer`)
console.log(`   3. Enjoy browsing your Kenney assets!`)

// Utility functions

function getAssetDirectoryStats(assetDir: string) {
  if (!fs.existsSync(assetDir)) {
    return null
  }

  let totalSize = 0
  let files = 0
  let collections = 0
  
  function calculateSize(dir: string, isRoot = false) {
    const entries = fs.readdirSync(dir, { withFileTypes: true })
    
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name)
      
      if (entry.isDirectory()) {
        // Count top-level category directories and their subdirectories as collections
        if (isRoot || (entry.name !== '.git' && !entry.name.startsWith('.'))) {
          if (!isRoot) collections++
          calculateSize(fullPath, false)
        }
      } else {
        const stats = fs.statSync(fullPath)
        totalSize += stats.size
        files++
      }
    }
  }
  
  // Count category directories first
  const categoryDirs = fs.readdirSync(assetDir, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && !entry.name.startsWith('.'))
  
  for (const categoryDir of categoryDirs) {
    calculateSize(path.join(assetDir, categoryDir.name), false)
  }
  
  return { totalSize, files, collections }
}

function formatBytes(bytes: number) {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

async function getAssetStats() {
  try {
    const indexPath = path.join(projectRoot, 'generated', 'simple-index.json')
    if (fs.existsSync(indexPath)) {
      const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf-8'))
      return indexData.totalFolders || 'numerous'
    }
  } catch (error) {
    console.warn('Could not read asset stats:', error)
  }
  return 'numerous'
}