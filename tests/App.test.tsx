import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import { jest, describe, it, expect, beforeEach } from '@jest/globals'
import '@testing-library/jest-dom'
import App from '../src/App'
import { AssetLoader } from '../src/library/asset-loader'
import { CollectionLookup } from '../src/library/collection-lookup'

// Mock Wouter to avoid ESM import issues
jest.mock('wouter', () => ({
  Router: ({ children }: any) => <div data-testid="router">{children}</div>,
  Route: ({ children, path }: any) => (
    <div data-testid="route" data-path={path}>
      {children}
    </div>
  ),
  Switch: ({ children }: any) => <div data-testid="switch">{children}</div>,
  useLocation: () => ['/', jest.fn()],
}))

jest.mock('wouter/use-hash-location', () => ({
  useHashLocation: () => ['/', jest.fn()],
}))

// --- Mocks ---

// 1. Mock AssetLoader
jest.mock('../src/library/asset-loader')
const mockedAssetLoader = AssetLoader as jest.Mocked<typeof AssetLoader>

// 2. Mock CollectionLookup
jest.mock('../src/library/collection-lookup')
const mockedCollectionLookup = CollectionLookup as jest.Mocked<
  typeof CollectionLookup
>

// 3. Mock child components that are not the focus of the test
jest.mock('../src/library/asset-collection-list', () => ({
  AssetCollectionList: () => <div data-testid="asset-collection-list" />,
}))
jest.mock('../src/library/asset-viewer', () => ({
  AssetViewer: () => <div data-testid="asset-viewer" />,
}))
jest.mock('../src/library/sticky-header', () => ({
  StickyHeader: () => <div data-testid="sticky-header" />,
}))

// 4. Mock wouter and its hooks
const mockUseHashLocation = jest.fn()
jest.mock('wouter/use-hash-location', () => ({
  useHashLocation: mockUseHashLocation,
}))

// --- Tests ---

describe('App', () => {
  let mockGetInstance: any
  let mockFindBySlug: jest.Mock

  beforeEach(() => {
    jest.clearAllMocks()

    // Mock AssetLoader.getInstance() and its methods
    mockGetInstance = {
      loadAssetIndex: jest
        .fn()
        .mockResolvedValue({ folders: [{ name: 'Test' }], categories: [] }),
      getCategories: jest.fn().mockReturnValue(['2D Assets']),
    }
    mockedAssetLoader.getInstance.mockReturnValue(mockGetInstance)

    // Mock CollectionLookup
    mockFindBySlug = jest.fn()
    mockedCollectionLookup.mockImplementation(() => {
      return {
        findBySlug: mockFindBySlug,
      } as any
    })
  })

  it('should render the asset collection list on the home route', async () => {
    mockUseHashLocation.mockReturnValue(['/', jest.fn()])
    render(<App />)
    await waitFor(() => {
      expect(screen.getByTestId('asset-collection-list')).toBeInTheDocument()
    })
  })

  it('should render the asset viewer when on a collection route', async () => {
    mockUseHashLocation.mockReturnValue(['/collection/some-slug', jest.fn()])
    mockFindBySlug.mockReturnValue({ name: 'Test Collection' })

    render(<App />)

    await waitFor(() => {
      // The CollectionRoute component will be rendered
      // which in turn renders AssetViewer
      expect(screen.getByTestId('asset-viewer')).toBeInTheDocument()
    })
  })

  it('should render "Page not found" for an unknown route', async () => {
    mockUseHashLocation.mockReturnValue(['/unknown-route', jest.fn()])
    render(<App />)
    await waitFor(() => {
      expect(screen.getByText('Page not found')).toBeInTheDocument()
    })
  })

  it('should show loading state for a collection', async () => {
    mockUseHashLocation.mockReturnValue(['/collection/some-slug', jest.fn()])
    // Dont resolve findBySlug immediately
    let resolvePromise: (value: unknown) => void
    const promise = new Promise((resolve) => {
      resolvePromise = resolve
    })
    mockGetInstance.loadAssetIndex.mockReturnValue(promise)

    render(<App />)

    await waitFor(() => {
      expect(screen.getByText('Loading collection...')).toBeInTheDocument()
    })

    // now resolve
    resolvePromise!({ folders: [], categories: [] })
  })

  it('should handle collection not found', async () => {
    mockUseHashLocation.mockReturnValue(['/collection/not-found', jest.fn()])
    mockFindBySlug.mockReturnValue(null) // collection not found

    render(<App />)

    await waitFor(() => {
      expect(screen.getByText(/Collection not found/)).toBeInTheDocument()
    })
  })
})
