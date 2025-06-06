import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { UniversalMediaModal } from '../../src/library/universal-media-modal'
import { ThemeProvider } from '../../src/library/theme-context'

// Mock Ant Design Modal
jest.mock('antd', () => ({
  Modal: ({ children, open, onCancel, ...props }: any) => {
    if (!open) return null
    return (
      <div data-testid="universal-modal" {...props}>
        <button data-testid="modal-close" onClick={onCancel}>Close</button>
        <div data-testid="modal-content">{children}</div>
      </div>
    )
  }
}))

// Mock media detection
jest.mock('../../src/library/media-detector', () => ({
  detectMediaType: jest.fn(),
  MediaType: {
    IMAGE: 'image',
    AUDIO: 'audio',
    VIDEO: 'video',
    MODEL_3D: 'model_3d',
    UNKNOWN: 'unknown'
  }
}))

// Mock theme utilities
jest.mock('../../src/library/theme-utils', () => ({
  neutralBackground: jest.fn(() => '#ffffff')
}))

// Mock @google/model-viewer
jest.mock('@google/model-viewer', () => ({}))

// Mock Google Model Viewer (web component)
const mockModelViewer = {
  addEventListener: jest.fn(),
  removeEventListener: jest.fn(),
  setAttribute: jest.fn()
}

// Mock web component registration
Object.defineProperty(window, 'customElements', {
  value: {
    get: jest.fn(() => true), // Model viewer is "registered"
    define: jest.fn()
  }
})

// Mock document.createElement for model-viewer
const originalCreateElement = document.createElement
document.createElement = jest.fn((tagName: string) => {
  if (tagName === 'model-viewer') {
    return mockModelViewer as any
  }
  return originalCreateElement.call(document, tagName)
}) as any

// Mock localStorage for theme
const mockLocalStorage = {
  getItem: jest.fn(() => 'light'),
  setItem: jest.fn(),
  removeItem: jest.fn()
}
Object.defineProperty(window, 'localStorage', {
  value: mockLocalStorage
})

// Mock matchMedia for theme
Object.defineProperty(window, 'matchMedia', {
  value: jest.fn(() => ({
    matches: false,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn()
  }))
})

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <ThemeProvider>{children}</ThemeProvider>
)

describe('UniversalMediaModal', () => {
  const { detectMediaType, MediaType } = require('../../src/library/media-detector')

  const defaultProps = {
    isOpen: true,
    filePath: 'test-image.png',
    collection: {
      name: 'Test Collection',
      files: [
        { relativePath: 'test-image.png', size: 1024 },
        { relativePath: 'test-audio.mp3', size: 2048 },
        { relativePath: 'test-video.mp4', size: 4096 }
      ]
    },
    onClose: jest.fn(),
    onNavigate: jest.fn()
  }

  beforeEach(() => {
    jest.clearAllMocks()
    detectMediaType.mockReturnValue(MediaType.IMAGE)
  })

  describe('rendering', () => {
    it('should render modal when open', () => {
      render(
        <TestWrapper>
          <UniversalMediaModal {...defaultProps} />
        </TestWrapper>
      )
      
      expect(screen.getByTestId('universal-modal')).toBeInTheDocument()
    })

    it('should not render when closed', () => {
      render(
        <TestWrapper>
          <UniversalMediaModal {...defaultProps} isOpen={false} />
        </TestWrapper>
      )
      
      expect(screen.queryByTestId('universal-modal')).not.toBeInTheDocument()
    })

    it('should show file name in header', () => {
      render(
        <TestWrapper>
          <UniversalMediaModal {...defaultProps} />
        </TestWrapper>
      )
      
      expect(screen.getByText('test-image.png')).toBeInTheDocument()
    })
  })

  describe('media type detection and viewers', () => {
    it('should render image viewer for image files', () => {
      detectMediaType.mockReturnValue(MediaType.IMAGE)
      
      render(
        <TestWrapper>
          <UniversalMediaModal {...defaultProps} filePath="image.png" />
        </TestWrapper>
      )
      
      expect(screen.getByRole('img')).toBeInTheDocument()
      expect(screen.getByRole('img')).toHaveAttribute('src', 'image.png')
    })

    it('should render audio viewer for audio files', () => {
      detectMediaType.mockReturnValue(MediaType.AUDIO)
      
      render(
        <TestWrapper>
          <UniversalMediaModal {...defaultProps} filePath="audio.mp3" />
        </TestWrapper>
      )
      
      const audio = screen.getByTestId('audio-player')
      expect(audio).toBeInTheDocument()
      expect(audio).toHaveAttribute('src', 'audio.mp3')
    })

    it('should render video viewer for video files', () => {
      detectMediaType.mockReturnValue(MediaType.VIDEO)
      
      render(
        <TestWrapper>
          <UniversalMediaModal {...defaultProps} filePath="video.mp4" />
        </TestWrapper>
      )
      
      const video = screen.getByTestId('video-player')
      expect(video).toBeInTheDocument()
      expect(video).toHaveAttribute('src', 'video.mp4')
    })

    it('should render model viewer for 3D model files', () => {
      detectMediaType.mockReturnValue(MediaType.MODEL_3D)
      
      render(
        <TestWrapper>
          <UniversalMediaModal {...defaultProps} filePath="model.glb" />
        </TestWrapper>
      )
      
      expect(screen.getByTestId('model-viewer')).toBeInTheDocument()
    })

    it('should render unknown viewer for unsupported files', () => {
      detectMediaType.mockReturnValue(MediaType.UNKNOWN)
      
      render(
        <TestWrapper>
          <UniversalMediaModal {...defaultProps} filePath="document.pdf" />
        </TestWrapper>
      )
      
      expect(screen.getByTestId('unknown-viewer')).toBeInTheDocument()
      expect(screen.getByText(/Cannot preview this file type/)).toBeInTheDocument()
    })
  })

  describe('navigation', () => {
    it('should show navigation controls when multiple files', () => {
      render(
        <TestWrapper>
          <UniversalMediaModal {...defaultProps} />
        </TestWrapper>
      )
      
      expect(screen.getByLabelText('Previous file')).toBeInTheDocument()
      expect(screen.getByLabelText('Next file')).toBeInTheDocument()
    })

    it('should hide navigation for single file collection', () => {
      const singleFileProps = {
        ...defaultProps,
        collection: {
          name: 'Single File',
          files: [{ relativePath: 'single.png', size: 1024 }]
        }
      }
      
      render(
        <TestWrapper>
          <UniversalMediaModal {...singleFileProps} />
        </TestWrapper>
      )
      
      expect(screen.queryByLabelText('Previous file')).not.toBeInTheDocument()
      expect(screen.queryByLabelText('Next file')).not.toBeInTheDocument()
    })

    it('should call onNavigate when clicking previous', () => {
      render(
        <TestWrapper>
          <UniversalMediaModal {...defaultProps} />
        </TestWrapper>
      )
      
      fireEvent.click(screen.getByLabelText('Previous file'))
      
      expect(defaultProps.onNavigate).toHaveBeenCalledWith('test-video.mp4') // Previous file
    })

    it('should call onNavigate when clicking next', () => {
      render(
        <TestWrapper>
          <UniversalMediaModal {...defaultProps} />
        </TestWrapper>
      )
      
      fireEvent.click(screen.getByLabelText('Next file'))
      
      expect(defaultProps.onNavigate).toHaveBeenCalledWith('test-audio.mp3') // Next file
    })
  })

  describe('keyboard navigation', () => {
    it('should navigate on arrow keys', () => {
      render(
        <TestWrapper>
          <UniversalMediaModal {...defaultProps} />
        </TestWrapper>
      )
      
      fireEvent.keyDown(document, { key: 'ArrowLeft' })
      expect(defaultProps.onNavigate).toHaveBeenCalledWith('test-video.mp4')
      
      fireEvent.keyDown(document, { key: 'ArrowRight' })
      expect(defaultProps.onNavigate).toHaveBeenCalledWith('test-audio.mp3')
    })

    it('should close on escape key', () => {
      render(
        <TestWrapper>
          <UniversalMediaModal {...defaultProps} />
        </TestWrapper>
      )
      
      fireEvent.keyDown(document, { key: 'Escape' })
      
      expect(defaultProps.onClose).toHaveBeenCalled()
    })

    it('should ignore other keys', () => {
      render(
        <TestWrapper>
          <UniversalMediaModal {...defaultProps} />
        </TestWrapper>
      )
      
      fireEvent.keyDown(document, { key: 'Enter' })
      fireEvent.keyDown(document, { key: 'Space' })
      
      expect(defaultProps.onNavigate).not.toHaveBeenCalled()
      expect(defaultProps.onClose).not.toHaveBeenCalled()
    })
  })

  describe('image viewer functionality', () => {
    beforeEach(() => {
      detectMediaType.mockReturnValue(MediaType.IMAGE)
    })

    it('should show zoom controls for images', () => {
      render(
        <TestWrapper>
          <UniversalMediaModal {...defaultProps} />
        </TestWrapper>
      )
      
      expect(screen.getByLabelText('Zoom in')).toBeInTheDocument()
      expect(screen.getByLabelText('Zoom out')).toBeInTheDocument()
      expect(screen.getByLabelText('Reset zoom')).toBeInTheDocument()
    })

    it('should handle zoom in', () => {
      render(
        <TestWrapper>
          <UniversalMediaModal {...defaultProps} />
        </TestWrapper>
      )
      
      fireEvent.click(screen.getByLabelText('Zoom in'))
      
      expect(screen.getByText('110%')).toBeInTheDocument()
    })

    it('should handle zoom out', () => {
      render(
        <TestWrapper>
          <UniversalMediaModal {...defaultProps} />
        </TestWrapper>
      )
      
      fireEvent.click(screen.getByLabelText('Zoom out'))
      
      expect(screen.getByText('90%')).toBeInTheDocument()
    })

    it('should reset zoom', () => {
      render(
        <TestWrapper>
          <UniversalMediaModal {...defaultProps} />
        </TestWrapper>
      )
      
      // Zoom in first
      fireEvent.click(screen.getByLabelText('Zoom in'))
      expect(screen.getByText('110%')).toBeInTheDocument()
      
      // Reset zoom
      fireEvent.click(screen.getByLabelText('Reset zoom'))
      expect(screen.getByText('100%')).toBeInTheDocument()
    })
  })

  describe('file information', () => {
    it('should show file size when available', () => {
      render(
        <TestWrapper>
          <UniversalMediaModal {...defaultProps} />
        </TestWrapper>
      )
      
      expect(screen.getByText('1.0 KB')).toBeInTheDocument()
    })

    it('should show file index in collection', () => {
      render(
        <TestWrapper>
          <UniversalMediaModal {...defaultProps} />
        </TestWrapper>
      )
      
      expect(screen.getByText('1 of 3')).toBeInTheDocument()
    })
  })

  describe('error handling', () => {
    it('should handle missing collection gracefully', () => {
      render(
        <TestWrapper>
          <UniversalMediaModal {...defaultProps} collection={null} />
        </TestWrapper>
      )
      
      expect(screen.getByTestId('universal-modal')).toBeInTheDocument()
    })

    it('should handle missing file path gracefully', () => {
      render(
        <TestWrapper>
          <UniversalMediaModal {...defaultProps} filePath="" />
        </TestWrapper>
      )
      
      expect(screen.getByTestId('universal-modal')).toBeInTheDocument()
    })
  })

  describe('modal interactions', () => {
    it('should close when close button clicked', () => {
      render(
        <TestWrapper>
          <UniversalMediaModal {...defaultProps} />
        </TestWrapper>
      )
      
      fireEvent.click(screen.getByTestId('modal-close'))
      
      expect(defaultProps.onClose).toHaveBeenCalled()
    })
  })

  describe('theme integration', () => {
    it('should apply theme-aware styles', () => {
      const { neutralBackground } = require('../../src/library/theme-utils')
      
      render(
        <TestWrapper>
          <UniversalMediaModal {...defaultProps} />
        </TestWrapper>
      )
      
      expect(neutralBackground).toHaveBeenCalled()
    })
  })
})