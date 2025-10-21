/**
 * Smoke tests for Local File Access Service
 */

import {
  isFileSystemAccessSupported,
  fileToURL,
  createFileLoader,
} from '../../src/services/localFileAccess'

describe('Local File Access Service - Smoke Tests', () => {
  describe('isFileSystemAccessSupported', () => {
    it('should detect API availability', () => {
      window.showDirectoryPicker = jest.fn()
      expect(isFileSystemAccessSupported()).toBe(true)

      delete (window as any).showDirectoryPicker
      expect(isFileSystemAccessSupported()).toBe(false)
    })
  })

  describe('fileToURL', () => {
    it('should create object URL from file', () => {
      const mockCreateObjectURL = jest.fn(() => 'blob:mock-url')
      global.URL.createObjectURL = mockCreateObjectURL

      const file = new File(['content'], 'test.png', { type: 'image/png' })
      const url = fileToURL(file)

      expect(mockCreateObjectURL).toHaveBeenCalledWith(file)
      expect(url).toBe('blob:mock-url')
    })
  })

  describe('createFileLoader', () => {
    it('should fallback to remote path when no handle provided', async () => {
      const loader = createFileLoader(null)
      const result = await loader('/assets/test.png')
      expect(result).toBe('/assets/test.png')
    })
  })
})
