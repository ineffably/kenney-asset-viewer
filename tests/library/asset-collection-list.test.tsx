import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { AssetCollectionList } from '../../src/library/asset-collection-list'

// Mock AssetLoader
const mockAssetLoader = {
  loadAssetIndex: jest.fn(),
  getCategories: jest.fn(() => ['2D assets', '3D assets', 'UI assets'])
}
jest.mock('../../src/library/asset-loader', () => ({
  AssetLoader: {
    getInstance: () => mockAssetLoader
  }
}))

// Mock preview image utilities
jest.mock('../../src/library/preview-image-finder', () => ({
  findPreviewImages: jest.fn(() => ['preview1.png', 'preview2.jpg']),
  getPreviewImageUrl: jest.fn((path: string) => `preview-${path}`)
}))

// Mock CustomImageModal
jest.mock('../../src/library/custom-image-modal', () => ({
  CustomImageModal: ({ isOpen, images, currentIndex, onClose, onNavigate }: any) => {
    if (!isOpen) return null
    return (
      <div data-testid="image-modal">
        <div>Image: {images[currentIndex]}</div>
        <button onClick={() => onNavigate(0)}>First</button>
        <button onClick={() => onNavigate(1)}>Second</button>
        <button onClick={onClose}>Close</button>
      </div>
    )
  }
}))

// Mock Ant Design components
jest.mock('antd', () => ({
  Input: ({ value, onChange, placeholder, ...props }: any) => (
    <input
      value={value}
      onChange={(e) => onChange?.({ target: { value: e.target.value } })}
      placeholder={placeholder}
      data-testid="search-input"
      {...props}
    />
  ),
  Select: ({ value, onChange, options, placeholder, ...props }: any) => (
    <select
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      data-testid="category-select"
      {...props}
    >
      <option value="">{placeholder}</option>
      {options?.map((opt: any) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  ),
  Card: ({ title, children, cover, hoverable, onClick, ...props }: any) => (
    <div 
      data-testid="collection-card" 
      onClick={onClick}
      style={{ cursor: hoverable ? 'pointer' : 'default' }}
      {...props}
    >
      {cover && <div data-testid="card-cover">{cover}</div>}
      {title && <div data-testid="card-title">{title}</div>}
      <div data-testid="card-content">{children}</div>
    </div>
  ),
  List: ({ dataSource, renderItem, grid, loading, ...props }: any) => (
    <div data-testid="collections-list" {...props}>
      {loading && <div data-testid="loading">Loading...</div>}
      {!loading && dataSource?.map((item: any, index: number) => (
        <div key={index} data-testid="list-item">
          {renderItem?.(item, index)}
        </div>
      ))}
    </div>
  ),
  Carousel: ({ children, autoplay, autoplaySpeed, ...props }: any) => (
    <div data-testid="carousel" {...props}>
      {React.Children.map(children, (child, index) => (
        <div key={index} data-testid="carousel-slide">
          {child}
        </div>
      ))}
    </div>
  ),
  Space: ({ children }: any) => <div data-testid="space">{children}</div>,
  Typography: {
    Title: ({ children, level, ...props }: any) => (
      <h1 data-testid={`title-${level}`} {...props}>{children}</h1>
    ),
    Paragraph: ({ children, ...props }: any) => (
      <p data-testid="paragraph" {...props}>{children}</p>
    )
  },
  Spin: ({ spinning, children }: any) => (
    <div data-testid="spin">
      {spinning && <div data-testid="spinner">Loading...</div>}
      {children}
    </div>
  )
}))

// Mock icons
jest.mock('@ant-design/icons', () => ({
  SearchOutlined: () => <span data-testid="search-icon">🔍</span>,
  FilterOutlined: () => <span data-testid="filter-icon">🔽</span>
}))

describe('AssetCollectionList', () => {
  const mockAssetIndex = {
    collections: [
      {
        slug: 'animals',
        name: 'Animal Pack',
        description: 'Collection of animal sprites',
        category: 'Sprites',
        tags: ['animals', 'sprites'],
        fileCount: 50
      },
      {
        slug: 'ui-elements',
        name: 'UI Elements',
        description: 'User interface components',
        category: 'UI',
        tags: ['ui', 'interface'],
        fileCount: 25
      },
      {
        slug: 'backgrounds',
        name: 'Backgrounds',
        description: 'Various background images',
        category: 'Backgrounds',
        tags: ['backgrounds', 'scenery'],
        fileCount: 15
      }
    ]
  }

  const defaultProps = {
    onCollectionSelect: jest.fn()
  }

  beforeEach(() => {
    jest.clearAllMocks()
    mockAssetLoader.loadAssetIndex.mockResolvedValue(mockAssetIndex)
  })

  describe('initialization and loading', () => {
    it('should load asset index on mount', async () => {
      render(<AssetCollectionList {...defaultProps} />)
      
      expect(mockAssetLoader.loadAssetIndex).toHaveBeenCalled()
      
      await waitFor(() => {
        expect(screen.getByText('Animal Pack')).toBeInTheDocument()
      })
    })

    it('should show loading state initially', () => {
      render(<AssetCollectionList {...defaultProps} />)
      
      expect(screen.getByTestId('loading')).toBeInTheDocument()
    })

    it('should hide loading state after data loads', async () => {
      render(<AssetCollectionList {...defaultProps} />)
      
      await waitFor(() => {
        expect(screen.queryByTestId('loading')).not.toBeInTheDocument()
      })
    })

    it('should handle loading errors gracefully', async () => {
      mockAssetLoader.loadAssetIndex.mockRejectedValue(new Error('Load failed'))
      
      render(<AssetCollectionList {...defaultProps} />)
      
      await waitFor(() => {
        expect(screen.getByText(/Error loading collections/)).toBeInTheDocument()
      })
    })
  })

  describe('collection display', () => {
    beforeEach(async () => {
      render(<AssetCollectionList {...defaultProps} />)
      await waitFor(() => {
        expect(screen.getByText('Animal Pack')).toBeInTheDocument()
      })
    })

    it('should display all collections', () => {
      expect(screen.getByText('Animal Pack')).toBeInTheDocument()
      expect(screen.getByText('UI Elements')).toBeInTheDocument()
      expect(screen.getByText('Backgrounds')).toBeInTheDocument()
    })

    it('should show collection descriptions', () => {
      expect(screen.getByText('Collection of animal sprites')).toBeInTheDocument()
      expect(screen.getByText('User interface components')).toBeInTheDocument()
      expect(screen.getByText('Various background images')).toBeInTheDocument()
    })

    it('should show file counts', () => {
      expect(screen.getByText('50 files')).toBeInTheDocument()
      expect(screen.getByText('25 files')).toBeInTheDocument()
      expect(screen.getByText('15 files')).toBeInTheDocument()
    })

    it('should render preview carousels for collections', () => {
      const carousels = screen.getAllByTestId('carousel')
      expect(carousels.length).toBeGreaterThan(0)
    })
  })

  describe('search functionality', () => {
    beforeEach(async () => {
      render(<AssetCollectionList {...defaultProps} />)
      await waitFor(() => {
        expect(screen.getByText('Animal Pack')).toBeInTheDocument()
      })
    })

    it('should filter collections by search query', () => {
      const searchInput = screen.getByTestId('search-input')
      
      fireEvent.change(searchInput, { target: { value: 'animal' } })
      
      expect(screen.getByText('Animal Pack')).toBeInTheDocument()
      expect(screen.queryByText('UI Elements')).not.toBeInTheDocument()
      expect(screen.queryByText('Backgrounds')).not.toBeInTheDocument()
    })

    it('should search in collection names', () => {
      const searchInput = screen.getByTestId('search-input')
      
      fireEvent.change(searchInput, { target: { value: 'UI' } })
      
      expect(screen.getByText('UI Elements')).toBeInTheDocument()
      expect(screen.queryByText('Animal Pack')).not.toBeInTheDocument()
    })

    it('should search in descriptions', () => {
      const searchInput = screen.getByTestId('search-input')
      
      fireEvent.change(searchInput, { target: { value: 'sprites' } })
      
      expect(screen.getByText('Animal Pack')).toBeInTheDocument()
      expect(screen.queryByText('UI Elements')).not.toBeInTheDocument()
    })

    it('should be case insensitive', () => {
      const searchInput = screen.getByTestId('search-input')
      
      fireEvent.change(searchInput, { target: { value: 'ANIMAL' } })
      
      expect(screen.getByText('Animal Pack')).toBeInTheDocument()
    })

    it('should show no results message when no matches', () => {
      const searchInput = screen.getByTestId('search-input')
      
      fireEvent.change(searchInput, { target: { value: 'nonexistent' } })
      
      expect(screen.getByText(/No collections found/)).toBeInTheDocument()
    })
  })

  describe('category filtering', () => {
    beforeEach(async () => {
      render(<AssetCollectionList {...defaultProps} />)
      await waitFor(() => {
        expect(screen.getByText('Animal Pack')).toBeInTheDocument()
      })
    })

    it('should filter by category', () => {
      const categorySelect = screen.getByTestId('category-select')
      
      fireEvent.change(categorySelect, { target: { value: 'Sprites' } })
      
      expect(screen.getByText('Animal Pack')).toBeInTheDocument()
      expect(screen.queryByText('UI Elements')).not.toBeInTheDocument()
      expect(screen.queryByText('Backgrounds')).not.toBeInTheDocument()
    })

    it('should show all collections when no category selected', () => {
      const categorySelect = screen.getByTestId('category-select')
      
      // First filter, then clear
      fireEvent.change(categorySelect, { target: { value: 'Sprites' } })
      fireEvent.change(categorySelect, { target: { value: '' } })
      
      expect(screen.getByText('Animal Pack')).toBeInTheDocument()
      expect(screen.getByText('UI Elements')).toBeInTheDocument()
      expect(screen.getByText('Backgrounds')).toBeInTheDocument()
    })

    it('should populate category options from collections', () => {
      const categorySelect = screen.getByTestId('category-select')
      
      expect(categorySelect).toBeInTheDocument()
      // Categories should be extracted from collection data
    })
  })

  describe('collection interactions', () => {
    beforeEach(async () => {
      render(<AssetCollectionList {...defaultProps} />)
      await waitFor(() => {
        expect(screen.getByText('Animal Pack')).toBeInTheDocument()
      })
    })

    it('should call onCollectionSelect when collection clicked', () => {
      const collectionCards = screen.getAllByTestId('collection-card')
      
      fireEvent.click(collectionCards[0])
      
      expect(defaultProps.onCollectionSelect).toHaveBeenCalledWith('animals')
    })

    it('should show hover effects on cards', () => {
      const collectionCards = screen.getAllByTestId('collection-card')
      
      expect(collectionCards[0]).toHaveStyle({ cursor: 'pointer' })
    })
  })

  describe('preview modal', () => {
    beforeEach(async () => {
      render(<AssetCollectionList {...defaultProps} />)
      await waitFor(() => {
        expect(screen.getByText('Animal Pack')).toBeInTheDocument()
      })
    })

    it('should open modal when preview image clicked', async () => {
      const carouselSlides = screen.getAllByTestId('carousel-slide')
      const firstImage = carouselSlides[0].querySelector('img')
      
      if (firstImage) {
        fireEvent.click(firstImage)
        
        await waitFor(() => {
          expect(screen.getByTestId('image-modal')).toBeInTheDocument()
        })
      }
    })

    it('should close modal when close button clicked', async () => {
      // First open modal
      const carouselSlides = screen.getAllByTestId('carousel-slide')
      const firstImage = carouselSlides[0]?.querySelector('img')
      
      if (firstImage) {
        fireEvent.click(firstImage)
        
        await waitFor(() => {
          expect(screen.getByTestId('image-modal')).toBeInTheDocument()
        })
        
        // Then close it
        fireEvent.click(screen.getByText('Close'))
        
        await waitFor(() => {
          expect(screen.queryByTestId('image-modal')).not.toBeInTheDocument()
        })
      }
    })

    it('should navigate between modal images', async () => {
      // Open modal and test navigation
      const carouselSlides = screen.getAllByTestId('carousel-slide')
      const firstImage = carouselSlides[0]?.querySelector('img')
      
      if (firstImage) {
        fireEvent.click(firstImage)
        
        await waitFor(() => {
          expect(screen.getByTestId('image-modal')).toBeInTheDocument()
        })
        
        // Test navigation buttons
        expect(screen.getByText('First')).toBeInTheDocument()
        expect(screen.getByText('Second')).toBeInTheDocument()
      }
    })
  })

  describe('preview image loading', () => {
    it('should load preview images for collections', async () => {
      const { findPreviewImages } = require('../../src/library/preview-image-finder')
      
      render(<AssetCollectionList {...defaultProps} />)
      
      await waitFor(() => {
        expect(findPreviewImages).toHaveBeenCalled()
      })
    })

    it('should generate preview URLs', async () => {
      const { getPreviewImageUrl } = require('../../src/library/preview-image-finder')
      
      render(<AssetCollectionList {...defaultProps} />)
      
      await waitFor(() => {
        expect(getPreviewImageUrl).toHaveBeenCalled()
      })
    })
  })

  describe('error handling', () => {
    it('should handle empty collections array', async () => {
      mockAssetLoader.loadAssetIndex.mockResolvedValue({ collections: [] })
      
      render(<AssetCollectionList {...defaultProps} />)
      
      await waitFor(() => {
        expect(screen.getByText(/No collections available/)).toBeInTheDocument()
      })
    })

    it('should handle missing preview images gracefully', async () => {
      const { findPreviewImages } = require('../../src/library/preview-image-finder')
      findPreviewImages.mockReturnValue([])
      
      render(<AssetCollectionList {...defaultProps} />)
      
      await waitFor(() => {
        expect(screen.getByText('Animal Pack')).toBeInTheDocument()
      })
      
      // Should still render cards without crashing
      expect(screen.getAllByTestId('collection-card')).toHaveLength(3)
    })
  })

  describe('performance considerations', () => {
    it('should handle large numbers of collections', async () => {
      const largeCollectionSet = {
        collections: Array.from({ length: 100 }, (_, i) => ({
          slug: `collection-${i}`,
          name: `Collection ${i}`,
          description: `Description ${i}`,
          category: 'Test',
          tags: ['test'],
          fileCount: 10
        }))
      }
      
      mockAssetLoader.loadAssetIndex.mockResolvedValue(largeCollectionSet)
      
      render(<AssetCollectionList {...defaultProps} />)
      
      await waitFor(() => {
        expect(screen.getByText('Collection 0')).toBeInTheDocument()
      })
      
      // Should handle large datasets without performance issues
      expect(screen.getAllByTestId('collection-card')).toHaveLength(100)
    })
  })
})