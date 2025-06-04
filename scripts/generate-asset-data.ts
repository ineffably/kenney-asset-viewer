#!/usr/bin/env tsx
// Generate asset data from Kenney game assets directory

import { join } from 'path'
import { generateSimpleAssetIndex } from '../src/library/simple-asset-indexer'

async function main() {
  try {
    const rootDir = process.cwd()
    const assetsPath = join(rootDir, 'Kenney Game Assets All-in-1 3.0.0')
    const outputDir = join(rootDir, 'generated')

    // Generate simple asset index - just name and path
    await generateSimpleAssetIndex(assetsPath, outputDir)
  } catch (error) {
    console.error('❌ Error generating asset data:', error)
    process.exit(1)
  }
}

// Run main function
main()
