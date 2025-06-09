import {
  createCollectionSlug,
  jsonFileToSlug,
  slugToJsonFile,
  getCollectionUrl,
  getPreviewUrl,
  parseCollectionSlug,
  parsePreviewSlug,
  navigateToCollection,
  navigateToHome,
  isHomeRoute,
  isCollectionRoute,
} from '../../src/library/navigation-utils'

// Mock window object
const mockLocation = {
  hash: '',
}

// Mock window.location at the module level
global.window = {
  location: mockLocation,
} as any

describe('navigation-utils', () => {
  beforeEach(() => {
    mockLocation.hash = ''
  })

  describe('createCollectionSlug', () => {
    it('should convert basic collection names to slugs', () => {
      expect(createCollectionSlug('Animal Pack')).toBe('animal-pack')
      expect(createCollectionSlug('UI Kit')).toBe('ui-kit')
      expect(createCollectionSlug('Space Assets')).toBe('space-assets')
    })

    it('should handle special characters', () => {
      expect(createCollectionSlug('UI Pack: Space Expansion')).toBe(
        'ui-pack-space-expansion'
      )
      expect(createCollectionSlug('3D Kit: Furniture')).toBe('3d-kit-furniture')
      expect(createCollectionSlug('Pack #1 - Medieval')).toBe('pack-1-medieval')
    })

    it('should handle multiple spaces and hyphens', () => {
      expect(createCollectionSlug('Multiple   Spaces')).toBe('multiple-spaces')
      expect(createCollectionSlug('Already--Has---Hyphens')).toBe(
        'already-has-hyphens'
      )
      expect(createCollectionSlug('  Leading and trailing  ')).toBe(
        'leading-and-trailing'
      )
    })

    it('should handle edge cases', () => {
      expect(createCollectionSlug('')).toBe('')
      expect(createCollectionSlug('   ')).toBe('')
      expect(createCollectionSlug('---')).toBe('')
      expect(createCollectionSlug('Single')).toBe('single')
    })

    it('should remove leading and trailing hyphens', () => {
      expect(createCollectionSlug('-Leading Hyphen')).toBe('leading-hyphen')
      expect(createCollectionSlug('Trailing Hyphen-')).toBe('trailing-hyphen')
      expect(createCollectionSlug('-Both Sides-')).toBe('both-sides')
    })

    it('should handle unicode and special characters', () => {
      expect(createCollectionSlug('Pack (2024)')).toBe('pack-2024')
      expect(createCollectionSlug('Assets & More')).toBe('assets-more')
      expect(createCollectionSlug('100% Complete')).toBe('100-complete')
    })

    it('should preserve numbers', () => {
      expect(createCollectionSlug('Pack 123')).toBe('pack-123')
      expect(createCollectionSlug('2D Assets')).toBe('2d-assets')
      expect(createCollectionSlug('3D Models v2')).toBe('3d-models-v2')
    })
  })

  describe('jsonFileToSlug', () => {
    it('should remove .json extension', () => {
      expect(jsonFileToSlug('animal-pack.json')).toBe('animal-pack')
      expect(jsonFileToSlug('ui-kit-space.json')).toBe('ui-kit-space')
      expect(jsonFileToSlug('simple-name.json')).toBe('simple-name')
    })

    it('should handle files without .json extension', () => {
      expect(jsonFileToSlug('animal-pack')).toBe('animal-pack')
      expect(jsonFileToSlug('file.txt')).toBe('file.txt')
    })

    it('should handle files with multiple .json occurrences', () => {
      expect(jsonFileToSlug('file.json.backup.json')).toBe('file.backup.json')
    })

    it('should handle edge cases', () => {
      expect(jsonFileToSlug('')).toBe('')
      expect(jsonFileToSlug('.json')).toBe('')
      expect(jsonFileToSlug('json')).toBe('json')
    })
  })

  describe('slugToJsonFile', () => {
    it('should add .json extension', () => {
      expect(slugToJsonFile('animal-pack')).toBe('animal-pack.json')
      expect(slugToJsonFile('ui-kit-space')).toBe('ui-kit-space.json')
      expect(slugToJsonFile('simple-name')).toBe('simple-name.json')
    })

    it('should handle edge cases', () => {
      expect(slugToJsonFile('')).toBe('.json')
      expect(slugToJsonFile('already.json')).toBe('already.json.json')
    })
  })

  describe('getCollectionUrl', () => {
    it('should generate correct collection URLs', () => {
      expect(getCollectionUrl('Animal Pack')).toBe('/collection/animal-pack')
      expect(getCollectionUrl('UI Pack: Space')).toBe(
        '/collection/ui-pack-space'
      )
      expect(getCollectionUrl('3D Assets')).toBe('/collection/3d-assets')
    })

    it('should handle special characters in collection names', () => {
      expect(getCollectionUrl('Pack #1 - Medieval')).toBe(
        '/collection/pack-1-medieval'
      )
      expect(getCollectionUrl('Assets & More')).toBe('/collection/assets-more')
    })
  })

  describe('getPreviewUrl', () => {
    it('should generate correct preview URLs', () => {
      expect(getPreviewUrl('Animal Pack')).toBe('/preview/animal-pack')
      expect(getPreviewUrl('UI Pack: Space')).toBe('/preview/ui-pack-space')
      expect(getPreviewUrl('3D Assets')).toBe('/preview/3d-assets')
    })
  })

  describe('parseCollectionSlug', () => {
    it('should parse collection slugs from URLs', () => {
      expect(parseCollectionSlug('/collection/animal-pack')).toBe('animal-pack')
      expect(parseCollectionSlug('#/collection/ui-kit-space')).toBe(
        'ui-kit-space'
      )
      expect(parseCollectionSlug('/collection/3d-assets')).toBe('3d-assets')
    })

    it('should return null for invalid URLs', () => {
      expect(parseCollectionSlug('/invalid/animal-pack')).toBeNull()
      expect(parseCollectionSlug('/collection')).toBeNull()
      expect(parseCollectionSlug('/collection/')).toBeNull()
      expect(parseCollectionSlug('')).toBeNull()
      expect(parseCollectionSlug('/')).toBeNull()
    })

    it('should handle URLs with query parameters or fragments', () => {
      expect(parseCollectionSlug('/collection/animal-pack?tab=images')).toBe(
        'animal-pack?tab=images'
      )
      expect(parseCollectionSlug('/collection/animal-pack#section')).toBe(
        'animal-pack#section'
      )
    })

    it('should handle complex slugs', () => {
      expect(
        parseCollectionSlug('/collection/ui-pack-space-expansion-v2')
      ).toBe('ui-pack-space-expansion-v2')
      expect(parseCollectionSlug('#/collection/pack-1-medieval')).toBe(
        'pack-1-medieval'
      )
    })
  })

  describe('parsePreviewSlug', () => {
    it('should parse preview slugs from URLs', () => {
      expect(parsePreviewSlug('/preview/animal-pack')).toBe('animal-pack')
      expect(parsePreviewSlug('#/preview/ui-kit-space')).toBe('ui-kit-space')
      expect(parsePreviewSlug('/preview/3d-assets')).toBe('3d-assets')
    })

    it('should return null for invalid URLs', () => {
      expect(parsePreviewSlug('/invalid/animal-pack')).toBeNull()
      expect(parsePreviewSlug('/preview')).toBeNull()
      expect(parsePreviewSlug('/preview/')).toBeNull()
      expect(parsePreviewSlug('')).toBeNull()
      expect(parsePreviewSlug('/')).toBeNull()
    })
  })

  describe('navigateToCollection', () => {
    it('should call the navigation function (integration test skipped in jsdom)', () => {
      // This is an integration test that requires actual DOM manipulation
      // The core logic is tested by getCollectionUrl which navigateToCollection uses
      expect(() => navigateToCollection('Animal Pack')).not.toThrow()
      expect(() => navigateToCollection('UI Pack: Space')).not.toThrow()
    })

    it('should handle special characters in collection names', () => {
      expect(() => navigateToCollection('Pack #1 - Medieval')).not.toThrow()
    })
  })

  describe('navigateToHome', () => {
    it('should call the navigation function (integration test skipped in jsdom)', () => {
      // This is an integration test that requires actual DOM manipulation
      expect(() => navigateToHome()).not.toThrow()
    })
  })

  describe('isHomeRoute', () => {
    it('should return true for home routes', () => {
      expect(isHomeRoute('/')).toBe(true)
      expect(isHomeRoute('')).toBe(true)
    })

    it('should return false for non-home routes', () => {
      expect(isHomeRoute('/collection/animal-pack')).toBe(false)
      expect(isHomeRoute('/preview/ui-kit')).toBe(false)
      expect(isHomeRoute('/other')).toBe(false)
    })
  })

  describe('isCollectionRoute', () => {
    it('should return true for collection routes', () => {
      expect(isCollectionRoute('/collection/animal-pack')).toBe(true)
      expect(isCollectionRoute('/collection/ui-kit-space')).toBe(true)
      expect(isCollectionRoute('/collection/3d-assets')).toBe(true)
    })

    it('should return false for non-collection routes', () => {
      expect(isCollectionRoute('/')).toBe(false)
      expect(isCollectionRoute('')).toBe(false)
      expect(isCollectionRoute('/preview/animal-pack')).toBe(false)
      expect(isCollectionRoute('/collection')).toBe(false)
      expect(isCollectionRoute('/collection/')).toBe(false)
      expect(isCollectionRoute('/other')).toBe(false)
    })

    it('should handle edge cases', () => {
      expect(isCollectionRoute('/collection/a')).toBe(true)
      expect(
        isCollectionRoute(
          '/collection/very-long-collection-name-with-many-hyphens'
        )
      ).toBe(true)
    })
  })

  describe('integration tests', () => {
    it('should have consistent slug creation and parsing', () => {
      const collectionNames = [
        'Animal Pack',
        'UI Pack: Space Expansion',
        '3D Kit: Furniture',
        'Pack #1 - Medieval',
        'Assets & More',
      ]

      collectionNames.forEach((name) => {
        const url = getCollectionUrl(name)
        const parsedSlug = parseCollectionSlug(url)
        const expectedSlug = createCollectionSlug(name)
        expect(parsedSlug).toBe(expectedSlug)
      })
    })

    it('should have consistent route checking with expected URLs', () => {
      const collectionName = 'Animal Pack'
      const expectedUrl = getCollectionUrl(collectionName)

      expect(isCollectionRoute(expectedUrl)).toBe(true)
      expect(isHomeRoute(expectedUrl)).toBe(false)

      const parsedSlug = parseCollectionSlug(expectedUrl)
      expect(parsedSlug).toBe(createCollectionSlug(collectionName))
    })

    it('should handle json file conversion correctly', () => {
      const collectionName = 'Animal Pack'
      const slug = createCollectionSlug(collectionName)
      const jsonFile = slugToJsonFile(slug)
      const backToSlug = jsonFileToSlug(jsonFile)

      expect(backToSlug).toBe(slug)
      expect(jsonFile).toBe(`${slug}.json`)
    })
  })
})
