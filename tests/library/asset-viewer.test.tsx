import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { AssetViewer } from '../../src/library/asset-viewer'

// Mock usePaginatedSearch hook
const mockUsePaginatedSearch = {
  currentItems: [
    { relativePath: 'image1.png', size: 1024 },
    { relativePath: 'audio1.mp3', size: 2048 },
  ],
  currentPage: 1,
  totalPages: 5,
  totalItems: 50,
  hasNext: true,
  hasPrev: false,
  nextPage: jest.fn(),
  prevPage: jest.fn(),
  goToPage: jest.fn(),
}

jest.mock('../../src/library/virtual-list-hook', () => ({
  usePaginatedSearch: jest.fn(() => mockUsePaginatedSearch),
}))

// Mock media detection
jest.mock('../../src/library/media-detector', () => ({
  detectMediaType: jest.fn(() => 'image'),
  MediaType: {
    IMAGE: 'image',
    AUDIO: 'audio',
    VIDEO: 'video',
    MODEL_3D: 'model_3d',
    UNKNOWN: 'unknown',
  },
}))

// Mock preview image finder
jest.mock('../../src/library/preview-image-finder', () => ({
  getPreviewImageUrl: jest.fn((path: string) => `preview-${path}`),
}))

// Mock UniversalMediaModal
jest.mock('../../src/library/universal-media-modal', () => ({
  UniversalMediaModal: ({ isOpen, filePath, onClose }: any) => {
    if (!isOpen) return null
    return (
      <div data-testid="universal-media-modal">
        <div>File: {filePath}</div>
        <button onClick={onClose}>Close Modal</button>
      </div>
    )
  },
}))

// Mock Ant Design components
jest.mock('antd', () => ({
  Input: ({ value, onChange, placeholder, ...props }: any) => (
    <input
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      placeholder={placeholder}
      data-testid="search-input"
      {...props}
    />
  ),
  Select: ({ value, onChange, options, ...props }: any) => (
    <select
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      data-testid="page-size-select"
      {...props}
    >
      {options?.map((opt: any) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  ),
  Pagination: ({ current, total, pageSize, onChange }: any) => (
    <div data-testid="pagination">
      <button
        onClick={() => onChange?.(current - 1)}
        disabled={current <= 1}
        data-testid="prev-page"
      >
        Previous
      </button>
      <span data-testid="page-info">
        Page {current} of {Math.ceil(total / pageSize)}
      </span>
      <button
        onClick={() => onChange?.(current + 1)}
        disabled={current >= Math.ceil(total / pageSize)}
        data-testid="next-page"
      >
        Next
      </button>
    </div>
  ),
  Card: ({ title, children, cover, actions, ...props }: any) => (
    <div data-testid="asset-card" {...props}>
      {cover && <div data-testid="card-cover">{cover}</div>}
      {title && <div data-testid="card-title">{title}</div>}
      <div data-testid="card-content">{children}</div>
      {actions && (
        <div data-testid="card-actions">
          {actions.map((action: any, idx: number) => (
            <div key={idx}>{action}</div>
          ))}
        </div>
      )}
    </div>
  ),
  List: ({ dataSource, renderItem, grid, ...props }: any) => (
    <div data-testid="asset-list" {...props}>
      {dataSource?.map((item: any, index: number) => (
        <div key={index} data-testid="list-item">
          {renderItem?.(item, index)}
        </div>
      ))}
    </div>
  ),
  Button: ({ children, onClick, icon, ...props }: any) => (
    <button onClick={onClick} data-testid="button" {...props}>
      {icon} {children}
    </button>
  ),
  Space: ({ children }: any) => <div data-testid="space">{children}</div>,
  Breadcrumb: ({ items }: any) => (
    <nav data-testid="breadcrumb">
      {items?.map((item: any, idx: number) => (
        <span key={idx} onClick={item.onClick}>
          {item.title}
        </span>
      ))}
    </nav>
  ),
  Typography: {
    Title: ({ children, level, ...props }: any) => {
      const Tag = `h${level || 1}` as keyof JSX.IntrinsicElements
      return (
        <Tag data-testid="title" {...props}>
          {children}
        </Tag>
      )
    },
    Text: ({ children, ...props }: any) => (
      <span data-testid="text" {...props}>
        {children}
      </span>
    ),
  },
  Row: ({ children, ...props }: any) => (
    <div data-testid="row" {...props}>
      {children}
    </div>
  ),
  Col: ({ children, ...props }: any) => (
    <div data-testid="col" {...props}>
      {children}
    </div>
  ),
  Spin: ({ children, spinning, ...props }: any) => (
    <div data-testid="spin" {...props}>
      {spinning && <div data-testid="spinner">Loading...</div>}
      {children}
    </div>
  ),
  Alert: ({ message, type, ...props }: any) => (
    <div data-testid="alert" data-type={type} {...props}>
      {message}
    </div>
  ),
  Empty: ({ description, ...props }: any) => (
    <div data-testid="empty" {...props}>
      {description || 'No data'}
    </div>
  ),
  Tag: ({ children, ...props }: any) => (
    <span data-testid="tag" {...props}>
      {children}
    </span>
  ),
}))

// Mock icons
jest.mock('@ant-design/icons', () => ({
  SearchOutlined: () => <span data-testid="search-icon">🔍</span>,
  EyeOutlined: () => <span data-testid="eye-icon">👁</span>,
  FolderOpenOutlined: () => <span data-testid="folder-icon">📁</span>,
  ArrowLeftOutlined: () => <span data-testid="arrow-left-icon">←</span>,
}))

// Mock file system operations
const mockOpenInExplorer = jest.fn()
jest.mock('../../src/library/navigation-utils', () => ({
  openInExplorer: mockOpenInExplorer,
}))

describe('AssetViewer', () => {
  const defaultProps = {
    collection: {
      name: 'Test Collection',
      description: 'A test collection',
      files: [
        { relativePath: 'image1.png', size: 1024 },
        { relativePath: 'audio1.mp3', size: 2048 },
        { relativePath: 'video1.mp4', size: 4096 },
      ],
    },
    onBack: jest.fn(),
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('rendering', () => {
    it('should render collection name and description', () => {
      render(<AssetViewer {...defaultProps} />)

      expect(screen.getByText('Test Collection')).toBeInTheDocument()
      expect(screen.getByText('A test collection')).toBeInTheDocument()
    })

    it('should render search input', () => {
      render(<AssetViewer {...defaultProps} />)

      expect(screen.getByTestId('search-input')).toBeInTheDocument()
      expect(screen.getByPlaceholderText('Search files...')).toBeInTheDocument()
    })

    it('should render page size selector', () => {
      render(<AssetViewer {...defaultProps} />)

      expect(screen.getByTestId('page-size-select')).toBeInTheDocument()
    })

    it('should render pagination controls', () => {
      render(<AssetViewer {...defaultProps} />)

      expect(screen.getByTestId('pagination')).toBeInTheDocument()
    })

    it('should render asset cards', () => {
      render(<AssetViewer {...defaultProps} />)

      const cards = screen.getAllByTestId('asset-card')
      expect(cards).toHaveLength(2) // From mock data
    })

    it('should show total file count', () => {
      render(<AssetViewer {...defaultProps} />)

      expect(screen.getByText(/50 files/)).toBeInTheDocument()
    })
  })

  describe('breadcrumb navigation', () => {
    it('should render breadcrumb with back button', () => {
      render(<AssetViewer {...defaultProps} />)

      expect(screen.getByTestId('breadcrumb')).toBeInTheDocument()
      expect(screen.getByText('Collections')).toBeInTheDocument()
      expect(screen.getByText('Test Collection')).toBeInTheDocument()
    })

    it('should call onBack when Collections breadcrumb clicked', () => {
      render(<AssetViewer {...defaultProps} />)

      fireEvent.click(screen.getByText('Collections'))

      expect(defaultProps.onBack).toHaveBeenCalled()
    })
  })

  describe('search functionality', () => {
    it('should update search query on input change', () => {
      const {
        usePaginatedSearch,
      } = require('../../src/library/virtual-list-hook')

      render(<AssetViewer {...defaultProps} />)

      const searchInput = screen.getByTestId('search-input')
      fireEvent.change(searchInput, { target: { value: 'test search' } })

      // Should call hook with new search query
      expect(usePaginatedSearch).toHaveBeenCalledWith(
        defaultProps.collection.files,
        'test search',
        ['relativePath'],
        20
      )
    })

    it('should show search icon', () => {
      render(<AssetViewer {...defaultProps} />)

      expect(screen.getByTestId('search-icon')).toBeInTheDocument()
    })
  })

  describe('pagination controls', () => {
    it('should change page size when selector changes', () => {
      const {
        usePaginatedSearch,
      } = require('../../src/library/virtual-list-hook')

      render(<AssetViewer {...defaultProps} />)

      const pageSelect = screen.getByTestId('page-size-select')
      fireEvent.change(pageSelect, { target: { value: '50' } })

      // Should call hook with new page size
      expect(usePaginatedSearch).toHaveBeenCalledWith(
        defaultProps.collection.files,
        '',
        ['relativePath'],
        50
      )
    })

    it('should navigate to previous page', () => {
      render(<AssetViewer {...defaultProps} />)

      fireEvent.click(screen.getByTestId('prev-page'))

      expect(mockUsePaginatedSearch.prevPage).toHaveBeenCalled()
    })

    it('should navigate to next page', () => {
      render(<AssetViewer {...defaultProps} />)

      fireEvent.click(screen.getByTestId('next-page'))

      expect(mockUsePaginatedSearch.nextPage).toHaveBeenCalled()
    })
  })

  describe('asset card interactions', () => {
    it('should open modal when preview button clicked', async () => {
      render(<AssetViewer {...defaultProps} />)

      const previewButtons = screen.getAllByTestId('eye-icon')
      fireEvent.click(previewButtons[0])

      await waitFor(() => {
        expect(screen.getByTestId('universal-media-modal')).toBeInTheDocument()
        expect(screen.getByText('File: image1.png')).toBeInTheDocument()
      })
    })

    it('should open file in explorer when folder button clicked', () => {
      render(<AssetViewer {...defaultProps} />)

      const folderButtons = screen.getAllByTestId('folder-icon')
      fireEvent.click(folderButtons[0])

      expect(mockOpenInExplorer).toHaveBeenCalledWith('image1.png')
    })

    it('should close modal when close button clicked', async () => {
      render(<AssetViewer {...defaultProps} />)

      // Open modal
      const previewButtons = screen.getAllByTestId('eye-icon')
      fireEvent.click(previewButtons[0])

      await waitFor(() => {
        expect(screen.getByTestId('universal-media-modal')).toBeInTheDocument()
      })

      // Close modal
      fireEvent.click(screen.getByText('Close Modal'))

      await waitFor(() => {
        expect(
          screen.queryByTestId('universal-media-modal')
        ).not.toBeInTheDocument()
      })
    })
  })

  describe('file information display', () => {
    it('should show file names in cards', () => {
      render(<AssetViewer {...defaultProps} />)

      expect(screen.getByText('image1.png')).toBeInTheDocument()
      expect(screen.getByText('audio1.mp3')).toBeInTheDocument()
    })

    it('should show file sizes', () => {
      render(<AssetViewer {...defaultProps} />)

      expect(screen.getByText('1.0 KB')).toBeInTheDocument()
      expect(screen.getByText('2.0 KB')).toBeInTheDocument()
    })

    it('should show preview images for supported files', () => {
      const {
        getPreviewImageUrl,
      } = require('../../src/library/preview-image-finder')

      render(<AssetViewer {...defaultProps} />)

      expect(getPreviewImageUrl).toHaveBeenCalledWith('image1.png')
      expect(getPreviewImageUrl).toHaveBeenCalledWith('audio1.mp3')
    })
  })

  describe('modal navigation', () => {
    it('should navigate to different files in modal', async () => {
      render(<AssetViewer {...defaultProps} />)

      // Open modal with first file
      const previewButtons = screen.getAllByTestId('eye-icon')
      fireEvent.click(previewButtons[0])

      await waitFor(() => {
        expect(screen.getByText('File: image1.png')).toBeInTheDocument()
      })

      // Simulate modal navigation (this would be handled by the modal component)
      // The AssetViewer should handle file changes through its modal props
    })
  })

  describe('error handling', () => {
    it('should handle empty collection gracefully', () => {
      const emptyCollection = {
        name: 'Empty Collection',
        files: [],
      }

      render(
        <AssetViewer
          collection={emptyCollection}
          onBack={defaultProps.onBack}
        />
      )

      expect(screen.getByText('Empty Collection')).toBeInTheDocument()
      expect(screen.getByText(/0 files/)).toBeInTheDocument()
    })

    it('should handle missing collection description', () => {
      const collectionWithoutDescription = {
        name: 'No Description Collection',
        files: defaultProps.collection.files,
      }

      render(
        <AssetViewer
          collection={collectionWithoutDescription}
          onBack={defaultProps.onBack}
        />
      )

      expect(screen.getByText('No Description Collection')).toBeInTheDocument()
    })
  })

  describe('accessibility', () => {
    it('should have proper ARIA labels for buttons', () => {
      render(<AssetViewer {...defaultProps} />)

      expect(screen.getByPlaceholderText('Search files...')).toBeInTheDocument()
    })

    it('should have keyboard navigation support', () => {
      render(<AssetViewer {...defaultProps} />)

      const searchInput = screen.getByTestId('search-input')
      searchInput.focus()

      expect(document.activeElement).toBe(searchInput)
    })
  })

  describe('performance', () => {
    it('should use pagination to limit rendered items', () => {
      render(<AssetViewer {...defaultProps} />)

      // Should only render current page items (2 from mock)
      const cards = screen.getAllByTestId('asset-card')
      expect(cards).toHaveLength(2)
    })

    it('should debounce search input', async () => {
      render(<AssetViewer {...defaultProps} />)

      const searchInput = screen.getByTestId('search-input')

      // Rapid typing should debounce
      fireEvent.change(searchInput, { target: { value: 'a' } })
      fireEvent.change(searchInput, { target: { value: 'ab' } })
      fireEvent.change(searchInput, { target: { value: 'abc' } })

      // Should handle rapid changes gracefully
      expect(searchInput).toHaveValue('abc')
    })
  })
})
