import {
  AssetLoader,
  AssetIndex,
  AssetCollection,
} from '../../src/library/asset-loader'

// Mock fetch globally
const mockFetch = jest.fn()
global.fetch = mockFetch

describe('AssetLoader', () => {
  let assetLoader: AssetLoader
  let mockAssetIndex: AssetIndex
  let mockAssetCollection: AssetCollection

  beforeEach(() => {
    // Reset singleton instance
    ;(AssetLoader as any).instance = undefined
    assetLoader = AssetLoader.getInstance()

    // Reset fetch mock
    mockFetch.mockReset()

    // Mock data
    mockAssetIndex = {
      totalFolders: 3,
      totalFiles: 150,
      lastGenerated: '2024-01-01T00:00:00Z',
      folders: [
        {
          name: 'Animal Pack',
          category: '2D assets',
          fileCount: 50,
          jsonFile: 'animal-pack.json',
        },
        {
          name: 'UI Kit',
          category: '2D assets',
          fileCount: 30,
          jsonFile: 'ui-kit.json',
        },
        {
          name: 'Furniture Set',
          category: '3D assets',
          fileCount: 70,
          jsonFile: 'furniture-set.json',
        },
      ],
    }

    mockAssetCollection = {
      name: 'Animal Pack',
      category: '2D assets',
      files: [
        { name: 'dog.png', path: '2D assets/Animal Pack/dog.png' },
        { name: 'cat.png', path: '2D assets/Animal Pack/cat.png' },
        { name: 'Preview.png', path: '2D assets/Animal Pack/Preview.png' },
      ],
    }
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  describe('singleton pattern', () => {
    it('should return the same instance', () => {
      const instance1 = AssetLoader.getInstance()
      const instance2 = AssetLoader.getInstance()
      expect(instance1).toBe(instance2)
    })

    it('should maintain state across getInstance calls', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockAssetIndex,
      })

      const instance1 = AssetLoader.getInstance()
      await instance1.loadAssetIndex()

      const instance2 = AssetLoader.getInstance()
      const categories1 = instance1.getCategories()
      const categories2 = instance2.getCategories()

      expect(categories1).toEqual(categories2)
      expect(categories1).toEqual(['2D assets', '3D assets'])
    })
  })

  describe('loadAssetIndex', () => {
    it('should successfully load asset index', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockAssetIndex,
      })

      const result = await assetLoader.loadAssetIndex()

      expect(mockFetch).toHaveBeenCalledWith('/generated/simple-index.json')
      expect(result).toEqual(mockAssetIndex)
    })

    it('should return cached asset index on subsequent calls', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockAssetIndex,
      })

      const result1 = await assetLoader.loadAssetIndex()
      const result2 = await assetLoader.loadAssetIndex()

      expect(mockFetch).toHaveBeenCalledTimes(1)
      expect(result1).toBe(result2)
      expect(result1).toEqual(mockAssetIndex)
    })

    it('should handle fetch errors', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        statusText: 'Not Found',
      })

      await expect(assetLoader.loadAssetIndex()).rejects.toThrow(
        'Failed to load asset index: Not Found'
      )
    })

    it('should handle network errors', async () => {
      mockFetch.mockRejectedValueOnce(new Error('Network error'))

      await expect(assetLoader.loadAssetIndex()).rejects.toThrow(
        'Network error'
      )
    })

    it('should handle null response data', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => null,
      })

      await expect(assetLoader.loadAssetIndex()).rejects.toThrow(
        'Asset index failed to load'
      )
    })
  })

  describe('loadAssetCollection', () => {
    it('should successfully load asset collection', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockAssetCollection,
      })

      const result = await assetLoader.loadAssetCollection('animal-pack.json')

      expect(mockFetch).toHaveBeenCalledWith('/generated/animal-pack.json')
      expect(result).toEqual(mockAssetCollection)
    })

    it('should return cached collection on subsequent calls', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockAssetCollection,
      })

      const result1 = await assetLoader.loadAssetCollection('animal-pack.json')
      const result2 = await assetLoader.loadAssetCollection('animal-pack.json')

      expect(mockFetch).toHaveBeenCalledTimes(1)
      expect(result1).toBe(result2)
      expect(result1).toEqual(mockAssetCollection)
    })

    it('should handle different collection files separately', async () => {
      const mockUiCollection = {
        name: 'UI Kit',
        category: '2D assets',
        files: [{ name: 'button.png', path: '2D assets/UI Kit/button.png' }],
      }

      mockFetch
        .mockResolvedValueOnce({
          ok: true,
          json: async () => mockAssetCollection,
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => mockUiCollection,
        })

      const animalPack =
        await assetLoader.loadAssetCollection('animal-pack.json')
      const uiKit = await assetLoader.loadAssetCollection('ui-kit.json')

      expect(mockFetch).toHaveBeenCalledTimes(2)
      expect(animalPack).toEqual(mockAssetCollection)
      expect(uiKit).toEqual(mockUiCollection)
    })

    it('should handle fetch errors for collections', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        statusText: 'Not Found',
      })

      await expect(
        assetLoader.loadAssetCollection('missing-collection.json')
      ).rejects.toThrow(
        'Failed to load collection missing-collection.json: Not Found'
      )
    })

    it('should handle network errors for collections', async () => {
      mockFetch.mockRejectedValueOnce(new Error('Network error'))

      await expect(
        assetLoader.loadAssetCollection('animal-pack.json')
      ).rejects.toThrow('Network error')
    })
  })

  describe('getCategories', () => {
    it('should return empty array when no index is loaded', () => {
      const categories = assetLoader.getCategories()
      expect(categories).toEqual([])
    })

    it('should return sorted unique categories', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockAssetIndex,
      })

      await assetLoader.loadAssetIndex()
      const categories = assetLoader.getCategories()

      expect(categories).toEqual(['2D assets', '3D assets'])
    })

    it('should handle duplicate categories', async () => {
      const indexWithDuplicates = {
        ...mockAssetIndex,
        folders: [
          ...mockAssetIndex.folders,
          {
            name: 'Another 2D Pack',
            category: '2D assets',
            fileCount: 25,
            jsonFile: 'another-2d.json',
          },
        ],
      }

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => indexWithDuplicates,
      })

      await assetLoader.loadAssetIndex()
      const categories = assetLoader.getCategories()

      expect(categories).toEqual(['2D assets', '3D assets'])
    })
  })

  describe('searchCollections', () => {
    beforeEach(async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockAssetIndex,
      })
      await assetLoader.loadAssetIndex()
    })

    it('should return all collections when no query provided', () => {
      const results = assetLoader.searchCollections('')
      expect(results).toEqual(mockAssetIndex.folders)
    })

    it('should return all collections when query is whitespace', () => {
      const results = assetLoader.searchCollections('   ')
      expect(results).toEqual(mockAssetIndex.folders)
    })

    it('should search by collection name (case insensitive)', () => {
      const results = assetLoader.searchCollections('animal')
      expect(results).toHaveLength(1)
      expect(results[0].name).toBe('Animal Pack')
    })

    it('should search by category name', () => {
      const results = assetLoader.searchCollections('2D')
      expect(results).toHaveLength(2)
      expect(results.map((r) => r.name)).toEqual(['Animal Pack', 'UI Kit'])
    })

    it('should search case insensitively', () => {
      const results = assetLoader.searchCollections('FURNITURE')
      expect(results).toHaveLength(1)
      expect(results[0].name).toBe('Furniture Set')
    })

    it('should return empty array for no matches', () => {
      const results = assetLoader.searchCollections('nonexistent')
      expect(results).toEqual([])
    })

    it('should search partial matches', () => {
      const results = assetLoader.searchCollections('ui')
      expect(results).toHaveLength(1)
      expect(results[0].name).toBe('UI Kit')
    })

    it('should handle no loaded index gracefully', () => {
      const newLoader = new (AssetLoader as any)()
      const results = newLoader.searchCollections('test')
      expect(results).toEqual([])
    })
  })

  describe('filterByCategory', () => {
    beforeEach(async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockAssetIndex,
      })
      await assetLoader.loadAssetIndex()
    })

    it('should return all collections when no category provided', () => {
      const results = assetLoader.filterByCategory('')
      expect(results).toEqual(mockAssetIndex.folders)
    })

    it('should filter by exact category match', () => {
      const results = assetLoader.filterByCategory('2D assets')
      expect(results).toHaveLength(2)
      expect(results.map((r) => r.name)).toEqual(['Animal Pack', 'UI Kit'])
    })

    it('should filter by 3D category', () => {
      const results = assetLoader.filterByCategory('3D assets')
      expect(results).toHaveLength(1)
      expect(results[0].name).toBe('Furniture Set')
    })

    it('should return empty array for non-existent category', () => {
      const results = assetLoader.filterByCategory('Audio assets')
      expect(results).toEqual([])
    })

    it('should be case sensitive for category matching', () => {
      const results = assetLoader.filterByCategory('2d assets')
      expect(results).toEqual([])
    })

    it('should handle no loaded index gracefully', () => {
      const newLoader = new (AssetLoader as any)()
      const results = newLoader.filterByCategory('2D assets')
      expect(results).toEqual([])
    })
  })

  describe('integration tests', () => {
    it('should handle complete workflow', async () => {
      // Load index
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockAssetIndex,
      })

      const index = await assetLoader.loadAssetIndex()
      expect(index).toEqual(mockAssetIndex)

      // Get categories
      const categories = assetLoader.getCategories()
      expect(categories).toEqual(['2D assets', '3D assets'])

      // Search collections
      const searchResults = assetLoader.searchCollections('pack')
      expect(searchResults).toHaveLength(1)
      expect(searchResults[0].name).toBe('Animal Pack')

      // Filter by category
      const filtered = assetLoader.filterByCategory('2D assets')
      expect(filtered).toHaveLength(2)

      // Load collection
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockAssetCollection,
      })

      const collection =
        await assetLoader.loadAssetCollection('animal-pack.json')
      expect(collection).toEqual(mockAssetCollection)
    })

    it('should maintain performance with caching', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockAssetIndex,
      })

      // Load index multiple times
      await assetLoader.loadAssetIndex()
      await assetLoader.loadAssetIndex()
      await assetLoader.loadAssetIndex()

      expect(mockFetch).toHaveBeenCalledTimes(1)

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockAssetCollection,
      })

      // Load same collection multiple times
      await assetLoader.loadAssetCollection('animal-pack.json')
      await assetLoader.loadAssetCollection('animal-pack.json')
      await assetLoader.loadAssetCollection('animal-pack.json')

      expect(mockFetch).toHaveBeenCalledTimes(2) // 1 for index + 1 for collection
    })
  })
})
