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

// Type declaration for embedded data in release bundles
declare global {
  interface Window {
    __EMBEDDED_DATA__?: { [key: string]: any }
  }
}

export class AssetLoader {
  private static instance: AssetLoader
  private assetIndex: AssetIndex | null = null
  private loadedCollections: Map<string, AssetCollection> = new Map()
  private isEmbeddedMode: boolean = false

  static getInstance(): AssetLoader {
    if (!AssetLoader.instance) {
      AssetLoader.instance = new AssetLoader()
    }
    return AssetLoader.instance
  }

  constructor() {
    this.checkEmbeddedMode()
  }

  private checkEmbeddedMode(): void {
    const hasWindow = typeof window !== 'undefined'
    const hasEmbeddedData = hasWindow && !!window.__EMBEDDED_DATA__
    const isFileProtocol = hasWindow && window.location.protocol === 'file:'
    
    this.isEmbeddedMode = hasEmbeddedData || isFileProtocol
    
    // Only log in non-test environments
    if (typeof process === 'undefined' || process.env.NODE_ENV !== 'test') {
      if (this.isEmbeddedMode) {
        if (hasEmbeddedData) {
          console.log('[LOADER] Running in embedded mode (release bundle)')
        } else {
          console.log('[LOADER] Running in embedded mode (file:// protocol)')
        }
      } else {
        console.log('[LOADER] Running in development mode')
      }
    }
  }

  async loadAssetIndex(): Promise<AssetIndex> {
    if (this.assetIndex) {
      return this.assetIndex
    }

    if (!this.isEmbeddedMode) {
      this.checkEmbeddedMode()
    }

    try {
      if (this.isEmbeddedMode) {
        if (window.__EMBEDDED_DATA__) {
          const embeddedData = window.__EMBEDDED_DATA__['simple-index.json']
          if (!embeddedData) {
            throw new Error('simple-index.json not found in embedded data')
          }
          this.assetIndex = embeddedData
          if (typeof process === 'undefined' || process.env.NODE_ENV !== 'test') {
            console.log('[LOADER] Loaded asset index from embedded data')
          }
        } else {
          throw new Error('Running in embedded mode (file:// protocol) but no embedded data found. This HTML file may not be a proper release bundle.')
        }
      } else {
        const response = await fetch('/generated/simple-index.json')

        if (!response.ok) {
          throw new Error(`Failed to load asset index: ${response.statusText}`)
        }

        this.assetIndex = await response.json()
      }

      if (!this.assetIndex) {
        throw new Error('Asset index failed to load')
      }

      return this.assetIndex
    } catch (error) {
      if (typeof process === 'undefined' || process.env.NODE_ENV !== 'test') {
        console.error('[LOADER] ❌ Error loading asset index:', error)
      }
      throw error
    }
  }

  async loadAssetCollection(jsonFile: string): Promise<AssetCollection> {
    if (this.loadedCollections.has(jsonFile)) {
      return this.loadedCollections.get(jsonFile)!
    }

    if (!this.isEmbeddedMode) {
      this.checkEmbeddedMode()
    }

    try {
      let collection: AssetCollection

      if (this.isEmbeddedMode) {
        if (window.__EMBEDDED_DATA__) {
          const embeddedCollection = window.__EMBEDDED_DATA__[jsonFile]
          if (!embeddedCollection) {
            throw new Error(`${jsonFile} not found in embedded data`)
          }
          collection = embeddedCollection
          if (typeof process === 'undefined' || process.env.NODE_ENV !== 'test') {
            console.log(`[LOADER] Loaded collection ${jsonFile} from embedded data`)
          }
        } else {
          throw new Error(`Running in embedded mode (file:// protocol) but no embedded data found. Cannot load collection ${jsonFile}.`)
        }
      } else {
        const response = await fetch(`/generated/${jsonFile}`)

        if (!response.ok) {
          throw new Error(
            `Failed to load collection ${jsonFile}: ${response.statusText}`
          )
        }

        collection = await response.json()
      }

      this.loadedCollections.set(jsonFile, collection)
      return collection
    } catch (error) {
      if (typeof process === 'undefined' || process.env.NODE_ENV !== 'test') {
        console.error(`[LOADER] ❌ Error loading collection ${jsonFile}:`, error)
      }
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
