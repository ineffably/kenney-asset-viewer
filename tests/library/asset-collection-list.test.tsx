import '@testing-library/jest-dom'
import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { jest, describe, it, expect, beforeEach } from '@jest/globals'
import { AssetCollectionList } from '../../src/library/asset-collection-list'
import {
  findPreviewImages,
  getPreviewImageUrl,
} from '../../src/library/preview-image-finder'

// Mock AssetLoader
const mockAssetLoader = {
  loadAssetIndex: jest.fn(),
  searchCollections: jest.fn(),
  loadAssetCollection: jest.fn(),
  getCategories: jest.fn(() => ['2D assets', '3D assets', 'UI assets']),
}
jest.mock('../../src/library/asset-loader', () => ({
  AssetLoader: {
    getInstance: () => mockAssetLoader,
  },
}))

// Mock preview image utilities
jest.mock('../../src/library/preview-image-finder', () => ({
  findPreviewImages: jest.fn(),
  getPreviewImageUrl: jest.fn(),
}))

// Mock UniversalMediaModal
jest.mock('../../src/library/universal-media-modal', () => ({
  UniversalMediaModal: ({ open, onClose, ...props }: any) => {
    if (!open) return null
    return (
      <div data-testid="universal-media-modal" {...props}>
        <button onClick={onClose}>Close</button>
      </div>
    )
  },
}))

// Mock AnimatedImage
jest.mock('../../src/library/animated-image', () => ({
  AnimatedImage: ({ src, alt, ...props }: any) => (
    <img src={src} alt={alt} data-testid="animated-image" {...props} />
  ),
}))

// Mock Ant Design components
jest.mock('antd', () => {
  const antd = jest.requireActual('antd') as any
  return {
    ...antd,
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
    List: Object.assign(
      ({ dataSource, renderItem, loading }: any) => {
        if (loading) {
          return <div data-testid="loading">Loading...</div>
        }
        if (dataSource.length === 0) {
          return <div data-testid="empty-list"></div>
        }
        return (
          <div data-testid="collections-list">
            {dataSource.map((item: any, index: number) => (
              <div key={index}>{renderItem(item, index)}</div>
            ))}
          </div>
        )
      },
      {
        Item: ({ children }: any) => (
          <div data-testid="list-item">{children}</div>
        ),
      }
    ),
    Carousel: ({ children, ...props }: any) => (
      <div data-testid="carousel" {...props}>
        {children}
      </div>
    ),
    Typography: {
      ...antd.Typography,
      Text: ({ children, ...props }: any) => (
        <span data-testid="text" {...props}>
          {children}
        </span>
      ),
    },
    Spin: ({ spinning, children }: any) => {
      return spinning ? (
        <div data-testid="spinner">Loading...</div>
      ) : (
        <>{children}</>
      )
    },
    Alert: ({ message, description, type, action }: any) => (
      <div data-testid={`alert-${type}`}>
        <div data-testid="alert-message">{message}</div>
        <div data-testid="alert-description">{description}</div>
        {action && <div data-testid="alert-action">{action}</div>}
      </div>
    ),
    Tag: ({ children, color }: any) => (
      <span data-testid="tag" data-color={color}>
        {children}
      </span>
    ),
    Space: ({ children }: any) => <div data-testid="space">{children}</div>,
  }
})

// Mock icons
jest.mock('@ant-design/icons', () => ({
  FolderOutlined: () => <span data-testid="folder-icon">📁</span>,
}))

describe('AssetCollectionList', () => {
  const mockAssetIndex = {
    folders: [
      {
        name: 'Animal Pack',
        description: 'Collection of animal sprites',
        category: '2D assets',
        tags: ['animals', 'sprites'],
        fileCount: 50,
        jsonFile: 'animals.json',
      },
      {
        name: 'UI Elements',
        description: 'User interface components',
        category: 'UI assets',
        tags: ['ui', 'interface'],
        fileCount: 25,
        jsonFile: 'ui.json',
      },
    ],
    categories: ['2D assets', 'UI assets'],
    totalFolders: 2,
    totalFiles: 75,
  }

  const defaultProps = {
    onCollectionSelect: jest.fn(),
  }

  beforeEach(() => {
    jest.clearAllMocks()
    ;(mockAssetLoader.loadAssetIndex as jest.Mock).mockResolvedValue(
      mockAssetIndex
    )
    ;(mockAssetLoader.searchCollections as jest.Mock).mockReturnValue(
      mockAssetIndex.folders
    )
    ;(findPreviewImages as jest.Mock).mockReturnValue([
      {
        path: '/previews/animal1.png',
        name: 'animal1.png',
        type: 'image/png',
      },
    ])
    ;(getPreviewImageUrl as jest.Mock).mockImplementation(
      (path: string) => `http://localhost${path}`
    )
    ;(mockAssetLoader.loadAssetCollection as jest.Mock).mockResolvedValue({
      files: [
        {
          path: '/previews/animal1.png',
          name: 'animal1.png',
          type: 'image/png',
        },
        {
          path: '/previews/animal2.png',
          name: 'animal2.png',
          type: 'image/png',
        },
      ],
    })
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
      expect(screen.getByTestId('spinner')).toBeInTheDocument()
    })

    it('should hide loading state after data loads', async () => {
      render(<AssetCollectionList {...defaultProps} />)
      await waitFor(() => {
        expect(screen.queryByTestId('spinner')).not.toBeInTheDocument()
      })
    })

    it('should handle loading errors gracefully', async () => {
      const errorMessage = 'Failed to load index'
      ;(mockAssetLoader.loadAssetIndex as jest.Mock).mockRejectedValue(
        new Error(errorMessage)
      )
      render(<AssetCollectionList {...defaultProps} />)
      await waitFor(() => {
        expect(screen.getByText('Error Loading Assets')).toBeInTheDocument()
        expect(screen.getByText(errorMessage)).toBeInTheDocument()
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
    })

    it('should show collection descriptions', () => {
      expect(
        screen.getByText('Collection of animal sprites')
      ).toBeInTheDocument()
      expect(screen.getByText('User interface components')).toBeInTheDocument()
    })

    it('should show file counts', () => {
      expect(screen.getByText(/50 files/)).toBeInTheDocument()
      expect(screen.getByText(/25 files/)).toBeInTheDocument()
    })

    it('should render preview carousels for collections', async () => {
      await waitFor(() => {
        expect(screen.getAllByTestId('carousel').length).toBeGreaterThan(0)
      })
    })
  })

  describe('search and filtering', () => {
    it('should filter collections by search query', async () => {
      const searchQuery = 'animal'
      ;(mockAssetLoader.searchCollections as jest.Mock).mockReturnValue([
        mockAssetIndex.folders[0],
      ])
      render(
        <AssetCollectionList {...defaultProps} searchQuery={searchQuery} />
      )
      await waitFor(() => {
        expect(mockAssetLoader.searchCollections).toHaveBeenCalledWith(
          searchQuery
        )
        expect(screen.getByText('Animal Pack')).toBeInTheDocument()
        expect(screen.queryByText('UI Elements')).not.toBeInTheDocument()
      })
    })

    it('should filter collections by category', async () => {
      render(
        <AssetCollectionList {...defaultProps} selectedCategory="UI assets" />
      )
      await waitFor(() => {
        expect(screen.queryByText('Animal Pack')).not.toBeInTheDocument()
        expect(screen.getByText('UI Elements')).toBeInTheDocument()
      })
    })

    it('should show no results message when no matches', async () => {
      ;(mockAssetLoader.searchCollections as jest.Mock).mockReturnValue([])
      render(
        <AssetCollectionList {...defaultProps} searchQuery="nonexistent" />
      )
      await waitFor(() => {
        expect(
          screen.getByText(/No collections match your criteria/i)
        ).toBeInTheDocument()
      })
    })
  })

  describe('collection interactions', () => {
    it('should call onCollectionSelect when collection clicked', async () => {
      render(<AssetCollectionList {...defaultProps} />)
      await waitFor(() => {
        expect(screen.getByText('Animal Pack')).toBeInTheDocument()
      })
      const animalPackCard = screen
        .getByText('Animal Pack')
        .closest('[data-testid="collection-card"]')
      fireEvent.click(animalPackCard!)
      expect(defaultProps.onCollectionSelect).toHaveBeenCalledWith(
        'Animal Pack'
      )
    })
  })

  describe('preview modal', () => {
    it('should open modal when preview image clicked', async () => {
      render(<AssetCollectionList {...defaultProps} />)
      await waitFor(() => {
        expect(screen.getByText('Animal Pack')).toBeInTheDocument()
      })
      const firstPreviewImage = await screen.findByTestId('animated-image')
      fireEvent.click(firstPreviewImage)
      await waitFor(() => {
        expect(screen.getByTestId('universal-media-modal')).toBeInTheDocument()
      })
    })
  })

  describe('error handling', () => {
    it('should handle empty collections array gracefully', async () => {
      ;(mockAssetLoader.loadAssetIndex as jest.Mock).mockResolvedValue({
        folders: [],
        categories: [],
        totalFolders: 0,
        totalFiles: 0,
      })
      render(<AssetCollectionList {...defaultProps} />)
      await waitFor(() => {
        expect(
          screen.getByText(/Showing 0 of 0 collections/)
        ).toBeInTheDocument()
        expect(screen.getByTestId('empty-list')).toBeInTheDocument()
      })
    })

    it('should handle missing preview images gracefully', async () => {
      ;(findPreviewImages as jest.Mock).mockResolvedValue([])
      render(<AssetCollectionList {...defaultProps} />)
      await waitFor(() => {
        expect(screen.getByText('Animal Pack')).toBeInTheDocument()
        expect(screen.queryByTestId('animated-image')).not.toBeInTheDocument()
      })
    })
  })
})
