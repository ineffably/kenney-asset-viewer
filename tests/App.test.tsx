import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import App from '../src/App'

// Mock the router
jest.mock('wouter', () => ({
  Router: ({ children }: any) => <div data-testid="router">{children}</div>,
  Route: ({ path, component: Component, children }: any) => {
    // Simple mock that renders component based on current mock location
    const mockLocation = (global as any).__MOCK_LOCATION__ || '/'
    if (path === '/' && mockLocation === '/') {
      return Component ? <Component /> : children
    }
    if (path === '/collection/:slug' && mockLocation.startsWith('/collection/')) {
      const slug = mockLocation.split('/')[2]
      return Component ? <Component params={{ slug }} /> : children({ params: { slug } })
    }
    return null
  },
  Switch: ({ children }: any) => <div data-testid="switch">{children}</div>,
  useLocation: () => [(global as any).__MOCK_LOCATION__ || '/', jest.fn()]
}))

jest.mock('wouter/use-hash-location', () => ({
  useHashLocation: () => [(global as any).__MOCK_LOCATION__ || '/', jest.fn()]
}))

// Mock AssetLoader
const mockAssetLoader = {
  loadAssetIndex: jest.fn(),
  loadAssetCollection: jest.fn()
}
jest.mock('../src/library/asset-loader', () => ({
  AssetLoader: {
    getInstance: () => mockAssetLoader
  }
}))

// Mock CollectionLookup
const mockCollectionLookup = {
  findBySlug: jest.fn(),
  initialize: jest.fn()
}
jest.mock('../src/library/collection-lookup', () => ({
  CollectionLookup: jest.fn().mockImplementation(() => mockCollectionLookup)
}))

// Mock navigation utilities
jest.mock('../src/library/navigation-utils', () => ({
  navigateToCollection: jest.fn()
}))

// Mock child components
jest.mock('../src/library/asset-collection-list', () => ({
  AssetCollectionList: ({ onCollectionSelect }: any) => (
    <div data-testid="asset-collection-list">
      <button onClick={() => onCollectionSelect('test-collection')}>
        Select Collection
      </button>
    </div>
  )
}))

jest.mock('../src/library/asset-viewer', () => ({
  AssetViewer: ({ collection, onBack }: any) => (
    <div data-testid="asset-viewer">
      <div>Collection: {collection?.name || 'Loading...'}</div>
      <button onClick={onBack}>Back</button>
    </div>
  )
}))

// Mock ThemeProvider
jest.mock('../src/library/theme-context', () => ({
  ThemeProvider: ({ children }: any) => <div data-testid="theme-provider">{children}</div>
}))

jest.mock('../src/library/theme-toggle', () => ({
  ThemeToggle: () => <button data-testid="theme-toggle">Toggle Theme</button>
}))

// Mock Ant Design components
jest.mock('antd', () => ({
  Layout: {
    Header: ({ children, ...props }: any) => <header data-testid="header" {...props}>{children}</header>,
    Content: ({ children, ...props }: any) => <main data-testid="content" {...props}>{children}</main>,
    Footer: ({ children, ...props }: any) => <footer data-testid="footer" {...props}>{children}</footer>
  },
  Typography: {
    Title: ({ children, level, ...props }: any) => {
      const Tag = `h${level || 1}` as keyof JSX.IntrinsicElements
      return <Tag data-testid="title" {...props}>{children}</Tag>
    },
    Text: ({ children, ...props }: any) => <span data-testid="text" {...props}>{children}</span>
  },
  Space: ({ children, ...props }: any) => <div data-testid="space" {...props}>{children}</div>,
  Button: ({ children, onClick, ...props }: any) => (
    <button onClick={onClick} data-testid="button" {...props}>
      {children}
    </button>
  )
}))

// CSS imports are handled by moduleNameMapper in jest.config.js

describe('App', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    // Reset mock location
    ;(global as any).__MOCK_LOCATION__ = '/'
    
    // Setup default mocks
    mockAssetLoader.loadAssetIndex.mockResolvedValue({
      collections: [
        { slug: 'test-collection', name: 'Test Collection' }
      ]
    })
    mockCollectionLookup.findBySlug.mockReturnValue({
      slug: 'test-collection',
      name: 'Test Collection'
    })
    mockAssetLoader.loadAssetCollection.mockResolvedValue({
      name: 'Test Collection',
      files: []
    })
  })

  describe('routing', () => {
    it('should render home route by default', async () => {
      render(<App />)
      
      await waitFor(() => {
        expect(screen.getByTestId('asset-collection-list')).toBeInTheDocument()
      })
    })

    it('should render collection route when navigating to collection', async () => {
      ;(global as any).__MOCK_LOCATION__ = '/collection/test-collection'
      
      render(<App />)
      
      await waitFor(() => {
        expect(screen.getByTestId('asset-viewer')).toBeInTheDocument()
      })
    })

    it('should show collection name in viewer', async () => {
      ;(global as any).__MOCK_LOCATION__ = '/collection/test-collection'
      
      render(<App />)
      
      await waitFor(() => {
        expect(screen.getByText('Collection: Test Collection')).toBeInTheDocument()
      })
    })
  })

  describe('layout structure', () => {
    it('should render header with title', async () => {
      render(<App />)
      
      expect(screen.getByText('Kenney Asset Viewer')).toBeInTheDocument()
    })

    it('should render within theme provider', () => {
      render(<App />)
      
      expect(screen.getByTestId('theme-provider')).toBeInTheDocument()
    })

    it('should have main content area', () => {
      render(<App />)
      
      const main = screen.getByTestId('content')
      expect(main).toBeInTheDocument()
    })

    it('should render footer', () => {
      render(<App />)
      
      expect(screen.getByText(/Built with React/)).toBeInTheDocument()
      expect(screen.getByText(/Kenney\.nl/)).toBeInTheDocument()
    })
  })

  describe('collection loading', () => {
    it('should show loading state while collection loads', async () => {
      ;(global as any).__MOCK_LOCATION__ = '/collection/test-collection'
      
      // Make loading take longer
      mockAssetLoader.loadAssetCollection.mockImplementation(() => 
        new Promise(resolve => setTimeout(resolve, 100))
      )
      
      render(<App />)
      
      // Should show loading initially
      expect(screen.getByText('Collection: Loading...')).toBeInTheDocument()
      
      await waitFor(() => {
        expect(screen.queryByText('Collection: Loading...')).not.toBeInTheDocument()
      })
    })

    it('should handle collection not found', async () => {
      ;(global as any).__MOCK_LOCATION__ = '/collection/nonexistent'
      
      mockCollectionLookup.findBySlug.mockReturnValue(null)
      
      render(<App />)
      
      await waitFor(() => {
        expect(screen.getByText('Collection not found')).toBeInTheDocument()
      })
    })

    it('should handle collection loading error', async () => {
      ;(global as any).__MOCK_LOCATION__ = '/collection/test-collection'
      
      mockAssetLoader.loadAssetCollection.mockRejectedValue(new Error('Load failed'))
      
      render(<App />)
      
      await waitFor(() => {
        expect(screen.getByText(/Error loading collection/)).toBeInTheDocument()
      })
    })
  })

  describe('navigation', () => {
    it('should handle collection selection from list', async () => {
      const { navigateToCollection } = require('../src/library/navigation-utils')
      
      render(<App />)
      
      await waitFor(() => {
        expect(screen.getByTestId('asset-collection-list')).toBeInTheDocument()
      })
      
      fireEvent.click(screen.getByText('Select Collection'))
      
      expect(navigateToCollection).toHaveBeenCalledWith('test-collection')
    })

    it('should handle back navigation from viewer', async () => {
      ;(global as any).__MOCK_LOCATION__ = '/collection/test-collection'
      const mockSetLocation = jest.fn()
      
      // Mock useLocation to return our setter
      jest.doMock('wouter', () => ({
        ...jest.requireActual('wouter'),
        useLocation: () => ['/collection/test-collection', mockSetLocation]
      }))
      
      render(<App />)
      
      await waitFor(() => {
        expect(screen.getByTestId('asset-viewer')).toBeInTheDocument()
      })
      
      fireEvent.click(screen.getByText('Back'))
      
      // Should navigate back to home
      expect(mockSetLocation).toHaveBeenCalledWith('/')
    })
  })

  describe('collection lookup initialization', () => {
    it('should initialize collection lookup on mount', async () => {
      render(<App />)
      
      await waitFor(() => {
        expect(mockCollectionLookup.initialize).toHaveBeenCalled()
      })
    })

    it('should handle initialization error gracefully', async () => {
      mockCollectionLookup.initialize.mockRejectedValue(new Error('Init failed'))
      
      // Should not crash
      expect(() => render(<App />)).not.toThrow()
    })
  })

  describe('error boundaries', () => {
    it('should handle asset index loading errors', async () => {
      mockAssetLoader.loadAssetIndex.mockRejectedValue(new Error('Index failed'))
      
      render(<App />)
      
      // Should still render without crashing
      expect(screen.getByText('Kenney Asset Viewer')).toBeInTheDocument()
    })
  })

  describe('accessibility', () => {
    it('should have proper heading structure', () => {
      render(<App />)
      
      const heading = screen.getByTestId('title')
      expect(heading).toHaveTextContent('Kenney Asset Viewer')
    })

    it('should have main landmark', () => {
      render(<App />)
      
      expect(screen.getByTestId('content')).toBeInTheDocument()
    })
  })
})