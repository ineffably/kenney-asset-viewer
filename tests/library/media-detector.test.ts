import {
  getMediaInfo,
  getPreviewIcon,
  canPreviewInModal,
  canInlinePreview,
  is3DModel,
  get3DFormatPriority,
  filter3DModelsByPriority,
  getBest3DModel,
  filterFilesByType,
  getAvailableFileTypes,
} from '../../src/library/media-detector'

describe('media-detector', () => {
  describe('getMediaInfo', () => {
    describe('image formats', () => {
      it('should detect common image formats as previewable images', () => {
        const imageFormats = [
          'png',
          'jpg',
          'jpeg',
          'gif',
          'svg',
          'webp',
          'bmp',
          'tiff',
        ]

        imageFormats.forEach((format) => {
          const result = getMediaInfo(`test.${format}`)
          expect(result).toEqual({
            type: 'image',
            extension: format,
            canPreview: true,
          })
        })
      })

      it('should handle uppercase image extensions', () => {
        const result = getMediaInfo('test.PNG')
        expect(result).toEqual({
          type: 'image',
          extension: 'png',
          canPreview: true,
        })
      })

      it('should handle mixed case image extensions', () => {
        const result = getMediaInfo('test.JpEg')
        expect(result).toEqual({
          type: 'image',
          extension: 'jpeg',
          canPreview: true,
        })
      })
    })

    describe('3D model formats', () => {
      it('should detect GLB/GLTF formats with priority 1', () => {
        const glbGltfFormats = ['glb', 'gltf']

        glbGltfFormats.forEach((format) => {
          const result = getMediaInfo(`model.${format}`)
          expect(result).toEqual({
            type: '3d',
            extension: format,
            canPreview: true,
            canInlinePreview: true,
            formatPriority: 1,
          })
        })
      })

      it('should detect OBJ format with priority 2', () => {
        const result = getMediaInfo('model.obj')
        expect(result).toEqual({
          type: '3d',
          extension: 'obj',
          canPreview: true,
          canInlinePreview: true,
          formatPriority: 2,
        })
      })

      it('should detect FBX format with priority 3', () => {
        const result = getMediaInfo('model.fbx')
        expect(result).toEqual({
          type: '3d',
          extension: 'fbx',
          canPreview: true,
          canInlinePreview: true,
          formatPriority: 3,
        })
      })

      it('should detect STL format with priority 4', () => {
        const result = getMediaInfo('model.stl')
        expect(result).toEqual({
          type: '3d',
          extension: 'stl',
          canPreview: true,
          canInlinePreview: true,
          formatPriority: 4,
        })
      })

      it('should detect other 3D formats as non-inline previewable', () => {
        const otherFormats = ['dae', '3ds']

        otherFormats.forEach((format) => {
          const result = getMediaInfo(`model.${format}`)
          expect(result).toEqual({
            type: '3d',
            extension: format,
            canPreview: false,
            canInlinePreview: false,
            formatPriority: format === 'dae' ? 5 : 6,
          })
        })
      })

      it('should handle uppercase 3D extensions', () => {
        const result = getMediaInfo('model.GLB')
        expect(result).toEqual({
          type: '3d',
          extension: 'glb',
          canPreview: true,
          canInlinePreview: true,
          formatPriority: 1,
        })
      })
    })

    describe('audio formats', () => {
      it('should detect audio formats as previewable', () => {
        const audioFormats = ['mp3', 'wav', 'ogg', 'flac', 'aac', 'm4a']

        audioFormats.forEach((format) => {
          const result = getMediaInfo(`audio.${format}`)
          expect(result).toEqual({
            type: 'audio',
            extension: format,
            canPreview: true,
          })
        })
      })

      it('should handle uppercase audio extensions', () => {
        const result = getMediaInfo('audio.MP3')
        expect(result).toEqual({
          type: 'audio',
          extension: 'mp3',
          canPreview: true,
        })
      })
    })

    describe('video formats', () => {
      it('should detect video formats as previewable', () => {
        const videoFormats = ['mp4', 'webm', 'avi', 'mov', 'mkv']

        videoFormats.forEach((format) => {
          const result = getMediaInfo(`video.${format}`)
          expect(result).toEqual({
            type: 'video',
            extension: format,
            canPreview: true,
          })
        })
      })

      it('should handle uppercase video extensions', () => {
        const result = getMediaInfo('video.MP4')
        expect(result).toEqual({
          type: 'video',
          extension: 'mp4',
          canPreview: true,
        })
      })
    })

    describe('unknown formats', () => {
      it('should handle unknown file formats', () => {
        const unknownFormats = ['txt', 'pdf', 'doc', 'zip', 'rar', 'exe']

        unknownFormats.forEach((format) => {
          const result = getMediaInfo(`file.${format}`)
          expect(result).toEqual({
            type: 'unknown',
            extension: format,
            canPreview: false,
          })
        })
      })

      it('should handle files without extensions', () => {
        const result = getMediaInfo('README')
        expect(result).toEqual({
          type: 'unknown',
          extension: 'readme',
          canPreview: false,
        })
      })

      it('should handle empty filenames', () => {
        const result = getMediaInfo('')
        expect(result).toEqual({
          type: 'unknown',
          extension: '',
          canPreview: false,
        })
      })

      it('should handle filenames with multiple dots', () => {
        const result = getMediaInfo('file.backup.png')
        expect(result).toEqual({
          type: 'image',
          extension: 'png',
          canPreview: true,
        })
      })

      it('should handle filenames ending with dot', () => {
        const result = getMediaInfo('file.')
        expect(result).toEqual({
          type: 'unknown',
          extension: '',
          canPreview: false,
        })
      })
    })
  })

  describe('getPreviewIcon', () => {
    it('should return correct icons for each media type', () => {
      const testCases = [
        { type: 'image' as const, expected: '🖼️' },
        { type: '3d' as const, expected: '🎮' },
        { type: 'audio' as const, expected: '🎵' },
        { type: 'video' as const, expected: '🎬' },
        { type: 'unknown' as const, expected: '📄' },
      ]

      testCases.forEach(({ type, expected }) => {
        const mediaInfo = { type, extension: 'test', canPreview: true }
        const result = getPreviewIcon(mediaInfo)
        expect(result).toBe(expected)
      })
    })

    it('should return default icon for invalid media type', () => {
      const mediaInfo = {
        type: 'invalid' as any,
        extension: 'test',
        canPreview: true,
      }
      const result = getPreviewIcon(mediaInfo)
      expect(result).toBe('📄')
    })
  })

  describe('canPreviewInModal', () => {
    it('should return true for previewable formats', () => {
      const previewableFiles = [
        'image.png',
        'model.glb',
        'model.gltf',
        'model.obj',
        'model.fbx',
        'model.stl',
        'audio.mp3',
        'video.mp4',
      ]

      previewableFiles.forEach((filename) => {
        const result = canPreviewInModal(filename)
        expect(result).toBe(true)
      })
    })

    it('should return false for non-previewable formats', () => {
      const nonPreviewableFiles = [
        'model.dae',
        'model.3ds',
        'document.txt',
        'archive.zip',
        'README',
      ]

      nonPreviewableFiles.forEach((filename) => {
        const result = canPreviewInModal(filename)
        expect(result).toBe(false)
      })
    })

    it('should be consistent with getMediaInfo canPreview property', () => {
      const testFiles = [
        'test.png',
        'test.glb',
        'test.obj',
        'test.mp3',
        'test.txt',
        'test.fbx',
      ]

      testFiles.forEach((filename) => {
        const mediaInfo = getMediaInfo(filename)
        const canPreview = canPreviewInModal(filename)
        expect(canPreview).toBe(mediaInfo.canPreview)
      })
    })
  })

  describe('canInlinePreview', () => {
    it('should return true for inline previewable 3D models', () => {
      const inlineFiles = ['model.glb', 'model.gltf', 'model.obj', 'model.fbx', 'model.stl']
      
      inlineFiles.forEach((filename) => {
        expect(canInlinePreview(filename)).toBe(true)
      })
    })

    it('should return false for non-inline previewable files', () => {
      const nonInlineFiles = ['model.dae', 'model.3ds', 'image.png', 'audio.mp3']
      
      nonInlineFiles.forEach((filename) => {
        expect(canInlinePreview(filename)).toBe(false)
      })
    })
  })

  describe('is3DModel', () => {
    it('should return true for 3D model files', () => {
      const modelFiles = ['model.glb', 'model.obj', 'model.fbx', 'model.stl']
      
      modelFiles.forEach((filename) => {
        expect(is3DModel(filename)).toBe(true)
      })
    })

    it('should return false for non-3D files', () => {
      const nonModelFiles = ['image.png', 'audio.mp3', 'video.mp4', 'doc.txt']
      
      nonModelFiles.forEach((filename) => {
        expect(is3DModel(filename)).toBe(false)
      })
    })
  })

  describe('get3DFormatPriority', () => {
    it('should return correct priorities for 3D formats', () => {
      expect(get3DFormatPriority('model.glb')).toBe(1)
      expect(get3DFormatPriority('model.gltf')).toBe(1)
      expect(get3DFormatPriority('model.obj')).toBe(2)
      expect(get3DFormatPriority('model.fbx')).toBe(3)
      expect(get3DFormatPriority('model.stl')).toBe(4)
    })

    it('should return 999 for non-3D files', () => {
      expect(get3DFormatPriority('image.png')).toBe(999)
      expect(get3DFormatPriority('audio.mp3')).toBe(999)
    })
  })

  describe('filter3DModelsByPriority', () => {
    it('should filter and sort 3D models by priority', () => {
      const files = ['model.obj', 'image.png', 'model.glb', 'model.fbx', 'audio.mp3']
      const result = filter3DModelsByPriority(files)
      expect(result).toEqual(['model.glb', 'model.obj', 'model.fbx'])
    })

    it('should return empty array when no 3D models', () => {
      const files = ['image.png', 'audio.mp3', 'video.mp4']
      const result = filter3DModelsByPriority(files)
      expect(result).toEqual([])
    })
  })

  describe('getBest3DModel', () => {
    it('should return the highest priority 3D model', () => {
      const files = ['model.obj', 'image.png', 'model.glb', 'model.fbx']
      expect(getBest3DModel(files)).toBe('model.glb')
    })

    it('should return null when no 3D models', () => {
      const files = ['image.png', 'audio.mp3']
      expect(getBest3DModel(files)).toBe(null)
    })
  })

  describe('filterFilesByType', () => {
    const testFiles = ['image.png', 'model.glb', 'model.obj', 'audio.mp3', 'video.mp4', 'doc.txt']

    it('should filter by type correctly', () => {
      expect(filterFilesByType(testFiles, 'images')).toEqual(['image.png'])
      expect(filterFilesByType(testFiles, '3d-glb')).toEqual(['model.glb'])
      expect(filterFilesByType(testFiles, '3d-obj')).toEqual(['model.obj'])
      expect(filterFilesByType(testFiles, 'audio')).toEqual(['audio.mp3'])
      expect(filterFilesByType(testFiles, 'video')).toEqual(['video.mp4'])
      expect(filterFilesByType(testFiles, 'all')).toEqual(testFiles)
    })

    it('should handle unknown filter types', () => {
      expect(filterFilesByType(testFiles, 'unknown')).toEqual(testFiles)
    })
  })

  describe('getAvailableFileTypes', () => {
    it('should return available file types with counts', () => {
      const files = ['image.png', 'model.glb', 'model.obj', 'audio.mp3']
      const result = getAvailableFileTypes(files)
      
      expect(result).toEqual(expect.arrayContaining([
        expect.objectContaining({ value: '3d-glb', label: 'GLB/GLTF', count: 1 }),
        expect.objectContaining({ value: 'images', label: 'Images', count: 1 }),
        expect.objectContaining({ value: '3d-obj', label: 'OBJ', count: 1 }),
        expect.objectContaining({ value: 'audio', label: 'Audio', count: 1 })
      ]))
    })

    it('should only return types with files', () => {
      const files = ['image.png', 'image.jpg']
      const result = getAvailableFileTypes(files)
      
      expect(result).toHaveLength(1)
      expect(result[0]).toEqual({ value: 'images', label: 'Images', count: 2 })
    })
  })
})
