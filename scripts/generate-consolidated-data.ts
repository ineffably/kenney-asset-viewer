#!/usr/bin/env tsx
/**
 * Consolidate all individual asset collection JSON files into a single file
 * for the Kenney Game Assets bundle.
 *
 * This creates a single kenney-assets-3.1.0.json file in the public folder
 * that can be served as a static asset for GitHub Pages.
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DATA_DIR = path.join(__dirname, '..', 'data', '3.1.0')
const OUTPUT_DIR = path.join(__dirname, '..', 'public')
const OUTPUT_FILE = path.join(OUTPUT_DIR, 'kenney-assets-3.1.0.json')

interface AssetFile {
  name: string
  path: string
}

interface AssetCollection {
  name: string
  category: string
  files: AssetFile[]
}

interface ConsolidatedData {
  version: string
  generatedAt: string
  totalCollections: number
  totalFiles: number
  collections: Record<string, AssetCollection>
}

console.log('🔧 Consolidating Kenney Asset Data...')
console.log(`📂 Reading from: ${DATA_DIR}`)

// Read all JSON files
const jsonFiles = fs.readdirSync(DATA_DIR).filter(f => f.endsWith('.json'))
console.log(`📊 Found ${jsonFiles.length} collection files`)

const collections: Record<string, AssetCollection> = {}
let totalFiles = 0

for (const jsonFile of jsonFiles) {
  const filePath = path.join(DATA_DIR, jsonFile)
  const content = fs.readFileSync(filePath, 'utf-8')
  const collection: AssetCollection = JSON.parse(content)

  const collectionId = jsonFile.replace('.json', '')

  // Skip if files array is missing
  if (!collection.files || !Array.isArray(collection.files)) {
    console.warn(`⚠️  Skipping ${jsonFile}: missing or invalid 'files' array`)
    continue
  }

  collections[collectionId] = collection
  totalFiles += collection.files.length
}

const consolidatedData: ConsolidatedData = {
  version: '3.1.0',
  generatedAt: new Date().toISOString(),
  totalCollections: jsonFiles.length,
  totalFiles,
  collections
}

// Ensure output directory exists
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true })
  console.log(`✅ Created output directory: ${OUTPUT_DIR}`)
}

// Write consolidated file
fs.writeFileSync(OUTPUT_FILE, JSON.stringify(consolidatedData, null, 2))

const stats = fs.statSync(OUTPUT_FILE)
const sizeInMB = (stats.size / (1024 * 1024)).toFixed(2)

console.log(`\n✅ Successfully created consolidated data file:`)
console.log(`   📄 File: ${OUTPUT_FILE}`)
console.log(`   📊 Collections: ${consolidatedData.totalCollections}`)
console.log(`   📁 Total Files: ${consolidatedData.totalFiles}`)
console.log(`   💾 Size: ${sizeInMB} MB`)
console.log(`\n🎉 Done!`)
