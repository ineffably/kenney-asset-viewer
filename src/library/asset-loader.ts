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
      return this.assetIndex
    }

    try {
      const response = await fetch('/generated/simple-index.json')

      if (!response.ok) {
        throw new Error(`Failed to load asset index: ${response.statusText}`)
      }

      this.assetIndex = await response.json()
      if (!this.assetIndex) {
        throw new Error('Asset index failed to load')
      }

      return this.assetIndex
    } catch (error) {
      console.error('[LOADER] ❌ Error loading asset index:', error)
      throw error
    }
  }

  async loadAssetCollection(jsonFile: string): Promise<AssetCollection> {
    if (this.loadedCollections.has(jsonFile)) {
      return this.loadedCollections.get(jsonFile)!
    }

    try {
      const response = await fetch(`/generated/${jsonFile}`)

      if (!response.ok) {
        throw new Error(
          `Failed to load collection ${jsonFile}: ${response.statusText}`
        )
      }

      const collection: AssetCollection = await response.json()

      this.loadedCollections.set(jsonFile, collection)
      return collection
    } catch (error) {
      console.error(`[LOADER] ❌ Error loading collection ${jsonFile}:`, error)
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
