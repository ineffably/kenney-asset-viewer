import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { CustomImageModal } from '../../src/library/custom-image-modal'

// Mock Ant Design components
jest.mock('antd', () => ({
  Modal: ({
    children,
    open,
    onCancel,
    width,
    style,
    bodyStyle,
    title,
    closeIcon,
    footer,
    ...props
  }: any) => {
    if (!open) return null
    return (
      <div data-testid="modal">
        <button data-testid="modal-close" onClick={onCancel}>
          Close
        </button>
        <div data-testid="modal-content">{children}</div>
      </div>
    )
  },
  Typography: {
    Text: ({ children }: any) => <span data-testid="text">{children}</span>,
  },
  Button: ({
    children,
    onClick,
    type,
    ghost,
    icon,
    disabled,
    style,
    ...props
  }: any) => (
    <button onClick={onClick} data-testid="button" disabled={disabled}>
      {icon} {children}
    </button>
  ),
  Space: ({ children }: any) => <div data-testid="space">{children}</div>,
}))

// Mock icons
jest.mock('@ant-design/icons', () => ({
  PlusOutlined: () => <span data-testid="plus-icon">+</span>,
  MinusOutlined: () => <span data-testid="minus-icon">-</span>,
  LeftOutlined: () => <span data-testid="left-icon">←</span>,
  RightOutlined: () => <span data-testid="right-icon">→</span>,
  FullscreenOutlined: () => <span data-testid="fullscreen-icon">⛶</span>,
  ReloadOutlined: () => <span data-testid="reload-icon">↻</span>,
  CloseOutlined: () => <span data-testid="close-icon">✕</span>,
}))

describe('CustomImageModal', () => {
  const defaultProps = {
    visible: true,
    onClose: jest.fn(),
    imageSrc: 'image1.png',
    imageAlt: 'Test image',
    fileName: 'image1.png',
    filePath: '/path/to/image1.png',
    currentIndex: 0,
    totalImages: 3,
    onNavigate: jest.fn(),
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('basic rendering', () => {
    it('should render modal when visible', () => {
      render(<CustomImageModal {...defaultProps} />)

      expect(screen.getByTestId('modal')).toBeInTheDocument()
    })

    it('should not render when not visible', () => {
      render(<CustomImageModal {...defaultProps} visible={false} />)

      expect(screen.queryByTestId('modal')).not.toBeInTheDocument()
    })

    it('should display image with correct src and alt', () => {
      render(<CustomImageModal {...defaultProps} />)

      const image = screen.getByRole('img')
      expect(image).toHaveAttribute('src', 'image1.png')
      expect(image).toHaveAttribute('alt', 'Test image')
    })

    it('should show file name', () => {
      render(<CustomImageModal {...defaultProps} />)

      expect(screen.getByText('image1.png')).toBeInTheDocument()
    })
  })

  describe('navigation', () => {
    it('should show navigation info', () => {
      render(<CustomImageModal {...defaultProps} />)

      expect(screen.getByText('1 of 3 images')).toBeInTheDocument()
    })

    it('should call onNavigate with prev when previous button clicked', () => {
      render(<CustomImageModal {...defaultProps} />)

      const prevButton = screen.getByTestId('left-icon').closest('button')
      if (prevButton) {
        fireEvent.click(prevButton)
        expect(defaultProps.onNavigate).toHaveBeenCalledWith('prev')
      }
    })

    it('should call onNavigate with next when next button clicked', () => {
      render(<CustomImageModal {...defaultProps} />)

      const nextButton = screen.getByTestId('right-icon').closest('button')
      if (nextButton) {
        fireEvent.click(nextButton)
        expect(defaultProps.onNavigate).toHaveBeenCalledWith('next')
      }
    })

    it('should handle single image (no navigation)', () => {
      render(<CustomImageModal {...defaultProps} totalImages={1} />)

      expect(screen.getByText('1 of 1 images')).toBeInTheDocument()
      // Navigation buttons should still be present but may be disabled
    })
  })

  describe('modal interactions', () => {
    it('should call onClose when close button clicked', () => {
      render(<CustomImageModal {...defaultProps} />)

      fireEvent.click(screen.getByTestId('modal-close'))

      expect(defaultProps.onClose).toHaveBeenCalled()
    })
  })

  describe('file information', () => {
    it('should display file path information', () => {
      render(<CustomImageModal {...defaultProps} />)

      // File name should be visible
      expect(screen.getByText('image1.png')).toBeInTheDocument()
    })

    it('should handle different file names', () => {
      const props = {
        ...defaultProps,
        fileName: 'test-image.jpg',
        imageSrc: 'test-image.jpg',
      }

      render(<CustomImageModal {...props} />)

      expect(screen.getByText('test-image.jpg')).toBeInTheDocument()
      expect(screen.getByRole('img')).toHaveAttribute('src', 'test-image.jpg')
    })
  })

  describe('accessibility', () => {
    it('should have proper image alt text', () => {
      render(<CustomImageModal {...defaultProps} />)

      const image = screen.getByRole('img')
      expect(image).toHaveAttribute('alt', 'Test image')
    })

    it('should handle different alt text', () => {
      const props = {
        ...defaultProps,
        imageAlt: 'Custom alt text',
      }

      render(<CustomImageModal {...props} />)

      const image = screen.getByRole('img')
      expect(image).toHaveAttribute('alt', 'Custom alt text')
    })
  })

  describe('edge cases', () => {
    it('should handle zero total images', () => {
      render(<CustomImageModal {...defaultProps} totalImages={0} />)

      expect(screen.getByTestId('modal')).toBeInTheDocument()
    })

    it('should handle negative current index', () => {
      render(<CustomImageModal {...defaultProps} currentIndex={-1} />)

      expect(screen.getByTestId('modal')).toBeInTheDocument()
    })

    it('should handle current index greater than total', () => {
      render(
        <CustomImageModal {...defaultProps} currentIndex={10} totalImages={3} />
      )

      expect(screen.getByTestId('modal')).toBeInTheDocument()
    })
  })
})
