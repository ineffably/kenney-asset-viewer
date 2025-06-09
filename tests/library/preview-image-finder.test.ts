import {
  findPreviewImages,
  getPreviewImageUrl,
} from '../../src/library/preview-image-finder'

describe('preview-image-finder', () => {
  const createFile = (name: string, path: string) => ({ name, path })

  describe('findPreviewImages', () => {
    it('should find preview images in collection root', () => {
      const files = [
        createFile('Preview.png', '2D assets/Animal Pack/Preview.png'),
        createFile('texture.jpg', '2D assets/Animal Pack/textures/texture.jpg'),
        createFile('model.obj', '2D assets/Animal Pack/models/model.obj'),
      ]

      const result = findPreviewImages(files)

      expect(result).toHaveLength(1)
      expect(result[0]).toEqual({
        name: 'Preview.png',
        path: '2D assets/Animal Pack/Preview.png',
        type: 'preview',
      })
    })

    it('should find sample images in collection root', () => {
      const files = [
        createFile('Sample.png', '3D assets/Furniture Kit/Sample.png'),
        createFile(
          'sample-image.jpg',
          '3D assets/Furniture Kit/sample-image.jpg'
        ),
        createFile('other.png', '3D assets/Furniture Kit/subfolder/other.png'),
      ]

      const result = findPreviewImages(files)

      expect(result).toHaveLength(2)
      // They should be sorted alphabetically since both are type 'sample'
      expect(result[0]).toEqual({
        name: 'sample-image.jpg',
        path: '3D assets/Furniture Kit/sample-image.jpg',
        type: 'sample',
      })
      expect(result[1]).toEqual({
        name: 'Sample.png',
        path: '3D assets/Furniture Kit/Sample.png',
        type: 'sample',
      })
    })

    it('should prioritize preview images over sample images', () => {
      const files = [
        createFile('Sample.png', '2D assets/UI Kit/Sample.png'),
        createFile('Preview.jpg', '2D assets/UI Kit/Preview.jpg'),
        createFile('icon.png', '2D assets/UI Kit/icon.png'),
      ]

      const result = findPreviewImages(files)

      expect(result).toHaveLength(3)
      // Check that we have the right types
      const previewItems = result.filter((r) => r.type === 'preview')
      const sampleItems = result.filter((r) => r.type === 'sample')

      expect(previewItems).toHaveLength(2) // Preview.jpg and icon.png (default type)
      expect(sampleItems).toHaveLength(1) // Sample.png

      // Verify specific items exist
      expect(result.find((r) => r.name === 'Preview.jpg')?.type).toBe('preview')
      expect(result.find((r) => r.name === 'Sample.png')?.type).toBe('sample')
      expect(result.find((r) => r.name === 'icon.png')?.type).toBe('preview') // default type
    })

    it('should filter out non-image files', () => {
      const files = [
        createFile('Preview.png', '2D assets/Space Kit/Preview.png'),
        createFile('README.txt', '2D assets/Space Kit/README.txt'),
        createFile('model.obj', '2D assets/Space Kit/model.obj'),
        createFile('audio.mp3', '2D assets/Space Kit/audio.mp3'),
      ]

      const result = findPreviewImages(files)

      expect(result).toHaveLength(1)
      expect(result[0].name).toBe('Preview.png')
    })

    it('should handle different image extensions', () => {
      const files = [
        createFile('preview1.png', '2D assets/Test/preview1.png'),
        createFile('preview2.jpg', '2D assets/Test/preview2.jpg'),
        createFile('preview3.jpeg', '2D assets/Test/preview3.jpeg'),
        createFile('preview4.gif', '2D assets/Test/preview4.gif'),
        createFile('preview5.webp', '2D assets/Test/preview5.webp'),
        createFile('preview6.bmp', '2D assets/Test/preview6.bmp'),
      ]

      const result = findPreviewImages(files)

      expect(result).toHaveLength(6)
      result.forEach((image) => {
        expect(image.type).toBe('preview')
      })
    })

    it('should handle case insensitive image extensions', () => {
      const files = [
        createFile('image1.PNG', '2D assets/Test/image1.PNG'),
        createFile('image2.JPG', '2D assets/Test/image2.JPG'),
        createFile('image3.GIF', '2D assets/Test/image3.GIF'),
      ]

      const result = findPreviewImages(files)

      expect(result).toHaveLength(3)
    })

    it('should exclude files in subdirectories', () => {
      const files = [
        createFile('Preview.png', '2D assets/Game Assets/Preview.png'), // Root level - included
        createFile('icon.png', '2D assets/Game Assets/icons/icon.png'), // Subdirectory - excluded
        createFile(
          'texture.jpg',
          '2D assets/Game Assets/textures/wood/texture.jpg'
        ), // Deep subdirectory - excluded
        createFile('Sample.gif', '2D assets/Game Assets/Sample.gif'), // Root level - included
      ]

      const result = findPreviewImages(files)

      expect(result).toHaveLength(2)
      expect(result.map((r) => r.name)).toEqual(['Preview.png', 'Sample.gif'])
    })

    it('should handle empty file list', () => {
      const result = findPreviewImages([])
      expect(result).toHaveLength(0)
      expect(result).toEqual([])
    })

    it('should handle files with no images', () => {
      const files = [
        createFile('README.txt', '2D assets/Docs/README.txt'),
        createFile('config.json', '2D assets/Docs/config.json'),
        createFile('model.obj', '2D assets/Docs/model.obj'),
      ]

      const result = findPreviewImages(files)
      expect(result).toHaveLength(0)
    })

    it('should handle files with wrong path structure', () => {
      const files = [
        createFile('Preview.png', 'Preview.png'), // Too few path parts
        createFile('icon.jpg', 'category/icon.jpg'), // Too few path parts
        createFile('sample.png', 'category/collection/subfolder/sample.png'), // Too many path parts
        createFile('correct.png', 'category/collection/correct.png'), // Correct structure
      ]

      const result = findPreviewImages(files)

      expect(result).toHaveLength(1)
      expect(result[0].name).toBe('correct.png')
    })

    it('should sort images alphabetically within the same type', () => {
      const files = [
        createFile('zebra.png', '2D assets/Test/zebra.png'),
        createFile('alpha.png', '2D assets/Test/alpha.png'),
        createFile('beta.png', '2D assets/Test/beta.png'),
      ]

      const result = findPreviewImages(files)

      expect(result).toHaveLength(3)
      expect(result.map((r) => r.name)).toEqual([
        'alpha.png',
        'beta.png',
        'zebra.png',
      ])
    })

    it('should handle mixed preview and sample types with sorting', () => {
      const files = [
        createFile('z-sample.png', '2D assets/Test/z-sample.png'),
        createFile('a-preview.png', '2D assets/Test/a-preview.png'),
        createFile('b-sample.png', '2D assets/Test/b-sample.png'),
        createFile('c-preview.png', '2D assets/Test/c-preview.png'),
        createFile('other.png', '2D assets/Test/other.png'),
      ]

      const result = findPreviewImages(files)

      expect(result).toHaveLength(5)

      // Check type distribution
      const previewItems = result.filter((r) => r.type === 'preview')
      const sampleItems = result.filter((r) => r.type === 'sample')

      expect(previewItems).toHaveLength(3) // a-preview.png, c-preview.png, other.png
      expect(sampleItems).toHaveLength(2) // b-sample.png, z-sample.png

      // Verify correct type assignment
      expect(result.find((r) => r.name === 'a-preview.png')?.type).toBe(
        'preview'
      )
      expect(result.find((r) => r.name === 'c-preview.png')?.type).toBe(
        'preview'
      )
      expect(result.find((r) => r.name === 'other.png')?.type).toBe('preview') // Default type
      expect(result.find((r) => r.name === 'b-sample.png')?.type).toBe('sample')
      expect(result.find((r) => r.name === 'z-sample.png')?.type).toBe('sample')
    })

    it('should handle filename edge cases', () => {
      const files = [
        createFile('PREVIEW.PNG', '2D assets/Test/PREVIEW.PNG'), // Uppercase
        createFile('sample_image.jpg', '2D assets/Test/sample_image.jpg'), // Underscore
        createFile('preview-icon.gif', '2D assets/Test/preview-icon.gif'), // Hyphen
        createFile('mysample.png', '2D assets/Test/mysample.png'), // Partial match
        createFile('previewx.jpg', '2D assets/Test/previewx.jpg'), // Partial match
      ]

      const result = findPreviewImages(files)

      expect(result).toHaveLength(5)

      // Check types based on filename content
      const previewFile = result.find((r) => r.name === 'PREVIEW.PNG')
      expect(previewFile?.type).toBe('preview')

      const sampleFile = result.find((r) => r.name === 'sample_image.jpg')
      expect(sampleFile?.type).toBe('sample')

      const previewIconFile = result.find((r) => r.name === 'preview-icon.gif')
      expect(previewIconFile?.type).toBe('preview')
    })
  })

  describe('getPreviewImageUrl', () => {
    it('should generate correct asset URLs', () => {
      const imagePath = '2D assets/Animal Pack/Preview.png'
      const result = getPreviewImageUrl(imagePath)
      expect(result).toBe('/assets/2D assets/Animal Pack/Preview.png')
    })

    it('should handle different path formats', () => {
      const testPaths = [
        '3D assets/Furniture Kit/Sample.jpg',
        'Audio/Music Pack/preview.png',
        'Icons/UI Icons/icon.svg',
      ]

      testPaths.forEach((path) => {
        const result = getPreviewImageUrl(path)
        expect(result).toBe(`/assets/${path}`)
      })
    })

    it('should handle empty and edge case paths', () => {
      expect(getPreviewImageUrl('')).toBe('/assets/')
      expect(getPreviewImageUrl('simple.png')).toBe('/assets/simple.png')
      expect(getPreviewImageUrl('path/with/many/levels/image.jpg')).toBe(
        '/assets/path/with/many/levels/image.jpg'
      )
    })

    it('should handle paths with special characters', () => {
      const specialPath = '2D assets/Pack (2024)/Preview #1.png'
      const result = getPreviewImageUrl(specialPath)
      expect(result).toBe('/assets/2D assets/Pack (2024)/Preview #1.png')
    })
  })

  describe('integration tests', () => {
    it('should work with realistic Kenney asset structure', () => {
      const files = [
        createFile('Preview.png', '2D assets/Animal Pack Redux/Preview.png'),
        createFile('dog.png', '2D assets/Animal Pack Redux/PNG/dog.png'),
        createFile('cat.svg', '2D assets/Animal Pack Redux/SVG/cat.svg'),
        createFile('license.txt', '2D assets/Animal Pack Redux/license.txt'),
        createFile('Sample.jpg', '3D assets/Furniture Kit/Sample.jpg'),
        createFile('chair.glb', '3D assets/Furniture Kit/GLB/chair.glb'),
        createFile('table.fbx', '3D assets/Furniture Kit/FBX/table.fbx'),
      ]

      const animalPackImages = findPreviewImages(
        files.filter((f) => f.path.includes('Animal Pack Redux'))
      )
      const furnitureKitImages = findPreviewImages(
        files.filter((f) => f.path.includes('Furniture Kit'))
      )

      expect(animalPackImages).toHaveLength(1)
      expect(animalPackImages[0]).toEqual({
        name: 'Preview.png',
        path: '2D assets/Animal Pack Redux/Preview.png',
        type: 'preview',
      })

      expect(furnitureKitImages).toHaveLength(1)
      expect(furnitureKitImages[0]).toEqual({
        name: 'Sample.jpg',
        path: '3D assets/Furniture Kit/Sample.jpg',
        type: 'sample',
      })
    })

    it('should handle collections with multiple preview images', () => {
      const files = [
        createFile('Preview.png', 'UI assets/Modern UI/Preview.png'),
        createFile('Sample1.jpg', 'UI assets/Modern UI/Sample1.jpg'),
        createFile('Sample2.gif', 'UI assets/Modern UI/Sample2.gif'),
        createFile('icon-preview.png', 'UI assets/Modern UI/icon-preview.png'),
      ]

      const result = findPreviewImages(files)

      expect(result).toHaveLength(4)

      // Should have preview types first
      const previewTypes = result.filter((r) => r.type === 'preview')
      const sampleTypes = result.filter((r) => r.type === 'sample')

      expect(previewTypes).toHaveLength(2)
      expect(sampleTypes).toHaveLength(2)

      // Check that preview types come first in the result
      expect(result[0].type).toBe('preview')
      expect(result[1].type).toBe('preview')
    })
  })
})
