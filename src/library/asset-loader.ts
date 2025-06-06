export interface AssetFile {
  name: string
  path: string
}

export interface AssetCollection {
  name: string
  category: string
  files: AssetFile[]
}

export interface AssetIndex {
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

export class AssetLoader {
  private static instance: AssetLoader
  private assetIndex: AssetIndex | null = null
  private loadedCollections: Map<string, AssetCollection> = new Map()

  static getInstance(): AssetLoader {
    if (!AssetLoader.instance) {
      AssetLoader.instance = new AssetLoader()
    }
    return AssetLoader.instance
  }

  async loadAssetIndex(): Promise<AssetIndex> {
    if (this.assetIndex) {
      console.log('[LOADER] 📋 Using cached asset index')
      return this.assetIndex
    }

    console.log('[LOADER] 📥 Loading asset index...')
    const startTime = Date.now()

    try {
      const response = await fetch('/generated/simple-index.json')
      const fetchTime = Date.now() - startTime
      console.log(
        `[LOADER] 🌐 Fetch completed in ${fetchTime}ms, status: ${response.status}`
      )

      if (!response.ok) {
        throw new Error(`Failed to load asset index: ${response.statusText}`)
      }

      const parseStart = Date.now()
      this.assetIndex = await response.json()
      const parseTime = Date.now() - parseStart
      const totalTime = Date.now() - startTime

      console.log(
        `[LOADER] ✅ Asset index loaded: ${this.assetIndex.totalFiles} files, ${this.assetIndex.totalFolders} folders`
      )
      console.log(`[LOADER] ⏱️  Parse: ${parseTime}ms, Total: ${totalTime}ms`)

      return this.assetIndex!
    } catch (error) {
      const totalTime = Date.now() - startTime
      console.error(
        `[LOADER] ❌ Error loading asset index after ${totalTime}ms:`,
        error
      )
      throw error
    }
  }

  async loadAssetCollection(jsonFile: string): Promise<AssetCollection> {
    if (this.loadedCollections.has(jsonFile)) {
      console.log(`[LOADER] 📋 Using cached collection: ${jsonFile}`)
      return this.loadedCollections.get(jsonFile)!
    }

    console.log(`[LOADER] 📥 Loading collection: ${jsonFile}`)
    const startTime = Date.now()

    try {
      const response = await fetch(`/generated/${jsonFile}`)
      const fetchTime = Date.now() - startTime
      console.log(
        `[LOADER] 🌐 Collection fetch completed in ${fetchTime}ms, status: ${response.status}`
      )

      if (!response.ok) {
        throw new Error(
          `Failed to load collection ${jsonFile}: ${response.statusText}`
        )
      }

      const parseStart = Date.now()
      const collection: AssetCollection = await response.json()
      const parseTime = Date.now() - parseStart
      const totalTime = Date.now() - startTime

      console.log(
        `[LOADER] ✅ Collection loaded: ${collection.name} (${collection.files.length} files)`
      )
      console.log(`[LOADER] ⏱️  Parse: ${parseTime}ms, Total: ${totalTime}ms`)

      this.loadedCollections.set(jsonFile, collection)
      return collection
    } catch (error) {
      const totalTime = Date.now() - startTime
      console.error(
        `[LOADER] ❌ Error loading collection ${jsonFile} after ${totalTime}ms:`,
        error
      )
      throw error
    }
  }

  getCategories(): string[] {
    if (!this.assetIndex) return []
    const categories = new Set(
      this.assetIndex.folders.map((folder) => folder.category)
    )
    return Array.from(categories).sort()
  }

  searchCollections(query: string): Array<AssetIndex['folders'][0]> {
    if (!this.assetIndex || !query.trim()) {
      return this.assetIndex?.folders || []
    }

    const lowerQuery = query.toLowerCase()
    return this.assetIndex.folders.filter(
      (folder) =>
        folder.name.toLowerCase().includes(lowerQuery) ||
        folder.category.toLowerCase().includes(lowerQuery)
    )
  }

  filterByCategory(category: string): Array<AssetIndex['folders'][0]> {
    if (!this.assetIndex || !category) {
      return this.assetIndex?.folders || []
    }

    return this.assetIndex.folders.filter(
      (folder) => folder.category === category
    )
  }
}
