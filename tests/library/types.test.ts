import {
  isImageFile,
  isAudioFile,
  IMAGE_EXTENSIONS,
  AUDIO_EXTENSIONS,
} from '../../src/library/types'

describe('types utilities', () => {
  describe('IMAGE_EXTENSIONS', () => {
    it('should contain common image extensions', () => {
      expect(IMAGE_EXTENSIONS).toContain('.png')
      expect(IMAGE_EXTENSIONS).toContain('.jpg')
      expect(IMAGE_EXTENSIONS).toContain('.jpeg')
      expect(IMAGE_EXTENSIONS).toContain('.gif')
      expect(IMAGE_EXTENSIONS).toContain('.webp')
      expect(IMAGE_EXTENSIONS).toContain('.svg')
    })

    it('should have all extensions in lowercase', () => {
      IMAGE_EXTENSIONS.forEach((ext) => {
        expect(ext).toBe(ext.toLowerCase())
        expect(ext).toMatch(/^\.[a-z]+$/)
      })
    })
  })

  describe('AUDIO_EXTENSIONS', () => {
    it('should contain common audio extensions', () => {
      expect(AUDIO_EXTENSIONS).toContain('.mp3')
      expect(AUDIO_EXTENSIONS).toContain('.wav')
      expect(AUDIO_EXTENSIONS).toContain('.ogg')
      expect(AUDIO_EXTENSIONS).toContain('.m4a')
    })

    it('should have all extensions in lowercase', () => {
      AUDIO_EXTENSIONS.forEach((ext) => {
        expect(ext).toBe(ext.toLowerCase())
        expect(ext).toMatch(/^\.[a-z0-9]+$/)
      })
    })
  })

  describe('isImageFile', () => {
    it('should return true for image files', () => {
      expect(isImageFile('photo.png')).toBe(true)
      expect(isImageFile('image.jpg')).toBe(true)
      expect(isImageFile('picture.jpeg')).toBe(true)
      expect(isImageFile('icon.gif')).toBe(true)
      expect(isImageFile('logo.webp')).toBe(true)
      expect(isImageFile('vector.svg')).toBe(true)
    })

    it('should handle uppercase extensions', () => {
      expect(isImageFile('PHOTO.PNG')).toBe(true)
      expect(isImageFile('Image.JPG')).toBe(true)
      expect(isImageFile('Picture.JPEG')).toBe(true)
    })

    it('should return false for non-image files', () => {
      expect(isImageFile('audio.mp3')).toBe(false)
      expect(isImageFile('video.mp4')).toBe(false)
      expect(isImageFile('document.pdf')).toBe(false)
      expect(isImageFile('archive.zip')).toBe(false)
      expect(isImageFile('code.js')).toBe(false)
    })

    it('should return false for files without extensions', () => {
      expect(isImageFile('filename')).toBe(false)
      expect(isImageFile('')).toBe(false)
    })

    it('should return false for files with dots but no valid extension', () => {
      expect(isImageFile('file.')).toBe(false)
      expect(isImageFile('file.unknown')).toBe(false)
      expect(isImageFile('file.txt')).toBe(false)
    })

    it('should handle complex filenames', () => {
      expect(isImageFile('my.complex.filename.png')).toBe(true)
      expect(isImageFile('file-with-dashes.jpg')).toBe(true)
      expect(isImageFile('file_with_underscores.jpeg')).toBe(true)
      expect(isImageFile('123-numbers.gif')).toBe(true)
    })
  })

  describe('isAudioFile', () => {
    it('should return true for audio files', () => {
      expect(isAudioFile('song.mp3')).toBe(true)
      expect(isAudioFile('sound.wav')).toBe(true)
      expect(isAudioFile('music.ogg')).toBe(true)
      expect(isAudioFile('track.m4a')).toBe(true)
    })

    it('should handle uppercase extensions', () => {
      expect(isAudioFile('SONG.MP3')).toBe(true)
      expect(isAudioFile('Sound.WAV')).toBe(true)
      expect(isAudioFile('Music.OGG')).toBe(true)
    })

    it('should return false for non-audio files', () => {
      expect(isAudioFile('image.png')).toBe(false)
      expect(isAudioFile('video.mp4')).toBe(false)
      expect(isAudioFile('document.pdf')).toBe(false)
      expect(isAudioFile('archive.zip')).toBe(false)
      expect(isAudioFile('code.js')).toBe(false)
    })

    it('should return false for files without extensions', () => {
      expect(isAudioFile('filename')).toBe(false)
      expect(isAudioFile('')).toBe(false)
    })

    it('should return false for files with dots but no valid extension', () => {
      expect(isAudioFile('file.')).toBe(false)
      expect(isAudioFile('file.unknown')).toBe(false)
      expect(isAudioFile('file.txt')).toBe(false)
    })

    it('should handle complex filenames', () => {
      expect(isAudioFile('my.complex.filename.mp3')).toBe(true)
      expect(isAudioFile('file-with-dashes.wav')).toBe(true)
      expect(isAudioFile('file_with_underscores.ogg')).toBe(true)
      expect(isAudioFile('123-numbers.m4a')).toBe(true)
    })
  })

  describe('edge cases', () => {
    it('should handle null and undefined inputs gracefully', () => {
      expect(isImageFile(null as any)).toBe(false)
      expect(isImageFile(undefined as any)).toBe(false)
      expect(isAudioFile(null as any)).toBe(false)
      expect(isAudioFile(undefined as any)).toBe(false)
    })

    it('should handle non-string inputs gracefully', () => {
      expect(isImageFile(123 as any)).toBe(false)
      expect(isImageFile({} as any)).toBe(false)
      expect(isImageFile([] as any)).toBe(false)
      expect(isAudioFile(123 as any)).toBe(false)
      expect(isAudioFile({} as any)).toBe(false)
      expect(isAudioFile([] as any)).toBe(false)
    })

    it('should handle paths with multiple dots correctly', () => {
      expect(isImageFile('/path/to/my.image.file.png')).toBe(true)
      expect(isImageFile('/path/to/my.audio.file.mp3')).toBe(false)
      expect(isAudioFile('/path/to/my.audio.file.mp3')).toBe(true)
      expect(isAudioFile('/path/to/my.image.file.png')).toBe(false)
    })
  })
})
