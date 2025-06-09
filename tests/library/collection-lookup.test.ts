import { CollectionLookup } from '../../src/library/collection-lookup'
import { AssetIndex } from '../../src/library/asset-loader'

describe('CollectionLookup', () => {
  let mockCollections: AssetIndex['folders']
  let collectionLookup: CollectionLookup

  beforeEach(() => {
    mockCollections = [
      {
        name: 'Animal Pack',
        category: '2D assets',
        fileCount: 50,
        jsonFile: 'animal-pack.json',
      },
      {
        name: 'UI Pack: Space Expansion',
        category: '2D assets',
        fileCount: 30,
        jsonFile: 'ui-pack-space-expansion.json',
      },
      {
        name: 'Furniture Kit',
        category: '3D assets',
        fileCount: 70,
        jsonFile: 'furniture-kit.json',
      },
      {
        name: 'Pack #1 - Medieval',
        category: 'Audio',
        fileCount: 25,
        jsonFile: 'pack-1-medieval.json',
      },
      {
        name: 'Assets & More',
        category: 'Mixed',
        fileCount: 100,
        jsonFile: 'assets-more.json',
      },
    ]

    collectionLookup = new CollectionLookup(mockCollections)
  })

  describe('constructor and initialization', () => {
    it('should build lookup maps from collections', () => {
      expect(collectionLookup.getAllSlugs()).toContain('animal-pack')
      expect(collectionLookup.getAllSlugs()).toContain(
        'ui-pack-space-expansion'
      )
      expect(collectionLookup.getAllSlugs()).toContain('furniture-kit')
    })

    it('should handle empty collections array', () => {
      const emptyLookup = new CollectionLookup([])
      expect(emptyLookup.getAllSlugs()).toEqual([])
    })

    it('should create slug mappings for all collections', () => {
      // Each collection creates slug mappings, but duplicates are overwritten
      const allSlugs = collectionLookup.getAllSlugs()
      expect(allSlugs.length).toBeGreaterThanOrEqual(mockCollections.length)
      // Each collection should have at least one slug
      mockCollections.forEach((collection) => {
        const slug = collectionLookup.getSlugForCollection(collection)
        expect(allSlugs).toContain(slug)
      })
    })
  })

  describe('findBySlug', () => {
    it('should find collection by name-based slug', () => {
      const result = collectionLookup.findBySlug('animal-pack')
      expect(result).toEqual(mockCollections[0])
    })

    it('should find collection by json-based slug', () => {
      const result = collectionLookup.findBySlug('animal-pack')
      expect(result).toEqual(mockCollections[0])
    })

    it('should handle special characters in slugs', () => {
      const result = collectionLookup.findBySlug('pack-1-medieval')
      expect(result?.name).toBe('Pack #1 - Medieval')
    })

    it('should handle complex special characters', () => {
      const result = collectionLookup.findBySlug('assets-more')
      expect(result?.name).toBe('Assets & More')
    })

    it('should return null for non-existent slug', () => {
      const result = collectionLookup.findBySlug('non-existent-slug')
      expect(result).toBeNull()
    })

    it('should be case sensitive', () => {
      const result = collectionLookup.findBySlug('ANIMAL-PACK')
      expect(result).toBeNull()
    })

    it('should handle empty slug', () => {
      const result = collectionLookup.findBySlug('')
      expect(result).toBeNull()
    })

    it('should find by json file slug without extension', () => {
      const result = collectionLookup.findBySlug('ui-pack-space-expansion')
      expect(result?.jsonFile).toBe('ui-pack-space-expansion.json')
    })
  })

  describe('findByName', () => {
    it('should find collection by exact name', () => {
      const result = collectionLookup.findByName('Animal Pack')
      expect(result).toEqual(mockCollections[0])
    })

    it('should find collection with special characters in name', () => {
      const result = collectionLookup.findByName('UI Pack: Space Expansion')
      expect(result).toEqual(mockCollections[1])
    })

    it('should find collection with symbols in name', () => {
      const result = collectionLookup.findByName('Pack #1 - Medieval')
      expect(result?.category).toBe('Audio')
    })

    it('should find collection with ampersand in name', () => {
      const result = collectionLookup.findByName('Assets & More')
      expect(result?.category).toBe('Mixed')
    })

    it('should return null for non-existent name', () => {
      const result = collectionLookup.findByName('Non-existent Collection')
      expect(result).toBeNull()
    })

    it('should be case sensitive for names', () => {
      const result = collectionLookup.findByName('animal pack')
      expect(result).toBeNull()
    })

    it('should handle empty name', () => {
      const result = collectionLookup.findByName('')
      expect(result).toBeNull()
    })

    it('should not match partial names', () => {
      const result = collectionLookup.findByName('Animal')
      expect(result).toBeNull()
    })
  })

  describe('findByJsonFile', () => {
    it('should find collection by exact json filename', () => {
      const result = collectionLookup.findByJsonFile('animal-pack.json')
      expect(result).toEqual(mockCollections[0])
    })

    it('should find collection with complex json filename', () => {
      const result = collectionLookup.findByJsonFile(
        'ui-pack-space-expansion.json'
      )
      expect(result?.name).toBe('UI Pack: Space Expansion')
    })

    it('should return null for non-existent json file', () => {
      const result = collectionLookup.findByJsonFile('missing-file.json')
      expect(result).toBeNull()
    })

    it('should be case sensitive for json filenames', () => {
      const result = collectionLookup.findByJsonFile('ANIMAL-PACK.JSON')
      expect(result).toBeNull()
    })

    it('should handle empty json filename', () => {
      const result = collectionLookup.findByJsonFile('')
      expect(result).toBeNull()
    })

    it('should not find by filename without extension', () => {
      const result = collectionLookup.findByJsonFile('animal-pack')
      expect(result).toBeNull()
    })

    it('should handle all collection json files', () => {
      mockCollections.forEach((collection) => {
        const result = collectionLookup.findByJsonFile(collection.jsonFile)
        expect(result).toEqual(collection)
      })
    })
  })

  describe('getAllSlugs', () => {
    it('should return all available slugs', () => {
      const slugs = collectionLookup.getAllSlugs()
      expect(slugs).toContain('animal-pack')
      expect(slugs).toContain('ui-pack-space-expansion')
      expect(slugs).toContain('furniture-kit')
      expect(slugs).toContain('pack-1-medieval')
      expect(slugs).toContain('assets-more')
    })

    it('should include slugs from both name and json file processing', () => {
      const slugs = collectionLookup.getAllSlugs()

      // Should contain slug for animal pack (whether from name or json file)
      expect(slugs).toContain('animal-pack')

      // When name-based and json-based slugs are the same, Map only stores one entry
      // So we just verify the slug exists and can find the collection
      const foundCollection = collectionLookup.findBySlug('animal-pack')
      expect(foundCollection?.name).toBe('Animal Pack')
    })

    it('should return array of strings', () => {
      const slugs = collectionLookup.getAllSlugs()
      expect(Array.isArray(slugs)).toBe(true)
      slugs.forEach((slug) => {
        expect(typeof slug).toBe('string')
      })
    })

    it('should not return null or undefined slugs', () => {
      const slugs = collectionLookup.getAllSlugs()
      slugs.forEach((slug) => {
        expect(slug).toBeTruthy()
        expect(slug.length).toBeGreaterThan(0)
      })
    })
  })

  describe('hasSlug', () => {
    it('should return true for existing slugs', () => {
      expect(collectionLookup.hasSlug('animal-pack')).toBe(true)
      expect(collectionLookup.hasSlug('ui-pack-space-expansion')).toBe(true)
      expect(collectionLookup.hasSlug('furniture-kit')).toBe(true)
    })

    it('should return false for non-existent slugs', () => {
      expect(collectionLookup.hasSlug('non-existent')).toBe(false)
      expect(collectionLookup.hasSlug('missing-collection')).toBe(false)
    })

    it('should return false for empty slug', () => {
      expect(collectionLookup.hasSlug('')).toBe(false)
    })

    it('should be case sensitive', () => {
      expect(collectionLookup.hasSlug('ANIMAL-PACK')).toBe(false)
    })

    it('should handle special character slugs', () => {
      expect(collectionLookup.hasSlug('pack-1-medieval')).toBe(true)
      expect(collectionLookup.hasSlug('assets-more')).toBe(true)
    })
  })

  describe('getSlugForCollection', () => {
    it('should generate correct slug from collection', () => {
      const slug = collectionLookup.getSlugForCollection(mockCollections[0])
      expect(slug).toBe('animal-pack')
    })

    it('should handle special characters in collection names', () => {
      const specialCollection = mockCollections.find(
        (c) => c.name === 'UI Pack: Space Expansion'
      )!
      const slug = collectionLookup.getSlugForCollection(specialCollection)
      expect(slug).toBe('ui-pack-space-expansion')
    })

    it('should handle symbols and numbers', () => {
      const symbolCollection = mockCollections.find(
        (c) => c.name === 'Pack #1 - Medieval'
      )!
      const slug = collectionLookup.getSlugForCollection(symbolCollection)
      expect(slug).toBe('pack-1-medieval')
    })

    it('should handle ampersands', () => {
      const ampersandCollection = mockCollections.find(
        (c) => c.name === 'Assets & More'
      )!
      const slug = collectionLookup.getSlugForCollection(ampersandCollection)
      expect(slug).toBe('assets-more')
    })

    it('should be consistent with findBySlug', () => {
      mockCollections.forEach((collection) => {
        const slug = collectionLookup.getSlugForCollection(collection)
        const foundCollection = collectionLookup.findBySlug(slug)
        expect(foundCollection).toEqual(collection)
      })
    })
  })

  describe('integration and consistency tests', () => {
    it('should maintain consistency between different lookup methods', () => {
      mockCollections.forEach((collection) => {
        // Test name lookup
        const byName = collectionLookup.findByName(collection.name)
        expect(byName).toEqual(collection)

        // Test json file lookup
        const byJsonFile = collectionLookup.findByJsonFile(collection.jsonFile)
        expect(byJsonFile).toEqual(collection)

        // Test slug lookup
        const slug = collectionLookup.getSlugForCollection(collection)
        const bySlug = collectionLookup.findBySlug(slug)
        expect(bySlug).toEqual(collection)

        // Test hasSlug consistency
        expect(collectionLookup.hasSlug(slug)).toBe(true)
      })
    })

    it('should handle roundtrip operations', () => {
      mockCollections.forEach((collection) => {
        // Name -> Slug -> Collection
        const slug = collectionLookup.getSlugForCollection(collection)
        const foundCollection = collectionLookup.findBySlug(slug)
        expect(foundCollection?.name).toBe(collection.name)

        // JsonFile -> Collection -> Slug -> Collection
        const byJsonFile = collectionLookup.findByJsonFile(collection.jsonFile)
        const slugFromFound = collectionLookup.getSlugForCollection(byJsonFile!)
        const finalCollection = collectionLookup.findBySlug(slugFromFound)
        expect(finalCollection).toEqual(collection)
      })
    })

    it('should handle edge cases with special characters consistently', () => {
      const edgeCases = [
        'Pack #1 - Medieval',
        'UI Pack: Space Expansion',
        'Assets & More',
      ]

      edgeCases.forEach((name) => {
        const collection = mockCollections.find((c) => c.name === name)!

        // Generate slug
        const slug = collectionLookup.getSlugForCollection(collection)

        // Verify roundtrip works
        const foundBySlug = collectionLookup.findBySlug(slug)
        expect(foundBySlug?.name).toBe(name)

        // Verify hasSlug works
        expect(collectionLookup.hasSlug(slug)).toBe(true)
      })
    })

    it('should work with realistic collection data', () => {
      // Test with realistic Kenney asset pack names
      const realisticCollections: AssetIndex['folders'] = [
        {
          name: 'Abstract Platformer',
          category: '2D assets',
          fileCount: 45,
          jsonFile: 'abstract-platformer.json',
        },
        {
          name: 'Space Shooter Redux',
          category: '2D assets',
          fileCount: 67,
          jsonFile: 'space-shooter-redux.json',
        },
        {
          name: 'Tiny Town',
          category: '3D assets',
          fileCount: 89,
          jsonFile: 'tiny-town.json',
        },
      ]

      const realisticLookup = new CollectionLookup(realisticCollections)

      // Test all lookup methods work
      expect(realisticLookup.findByName('Abstract Platformer')).toBeTruthy()
      expect(realisticLookup.findBySlug('abstract-platformer')).toBeTruthy()
      expect(
        realisticLookup.findByJsonFile('space-shooter-redux.json')
      ).toBeTruthy()
      expect(realisticLookup.hasSlug('tiny-town')).toBe(true)
    })
  })
})
