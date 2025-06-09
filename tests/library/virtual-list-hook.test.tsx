import React from 'react'
import { renderHook, act } from '@testing-library/react'
import {
  useVirtualList,
  usePaginatedSearch,
} from '../../src/library/virtual-list-hook'

// Mock data for testing
const createMockItems = (count: number) =>
  Array.from({ length: count }, (_, i) => ({
    id: i,
    name: `Item ${i}`,
    category: i % 2 === 0 ? 'even' : 'odd',
    description: `Description for item ${i}`,
  }))

describe('useVirtualList', () => {
  const mockItems = createMockItems(100)
  const defaultConfig = {
    itemHeight: 50,
    containerHeight: 300,
    overscan: 5,
  }

  beforeEach(() => {
    // Clear any existing containers
    document.body.innerHTML = ''
  })

  afterEach(() => {
    // Clean up
    document.body.innerHTML = ''
  })

  describe('basic functionality', () => {
    it('should return correct virtual items for initial render', () => {
      const { result } = renderHook(() =>
        useVirtualList(mockItems, defaultConfig)
      )

      const { virtualItems, totalHeight } = result.current

      // Should calculate correct total height
      expect(totalHeight).toBe(100 * 50) // 100 items * 50px height

      // Should return visible items plus overscan
      expect(virtualItems.length).toBeGreaterThan(0)
      expect(virtualItems.length).toBeLessThanOrEqual(
        Math.ceil(300 / 50) + 2 * 5 // visible items + overscan
      )

      // Check first virtual item structure
      const firstItem = virtualItems[0]
      expect(firstItem).toHaveProperty('index')
      expect(firstItem).toHaveProperty('item')
      expect(firstItem).toHaveProperty('style')
      expect(firstItem.style).toHaveProperty('position', 'absolute')
      expect(firstItem.style).toHaveProperty('height', 50)
    })

    it('should calculate correct visible range without overscan', () => {
      const { result } = renderHook(() =>
        useVirtualList(mockItems, { ...defaultConfig, overscan: 0 })
      )

      const { virtualItems } = result.current

      // With 300px container and 50px items, should show 7 items (0-6) due to ceiling calculation
      expect(virtualItems).toHaveLength(7)
      expect(virtualItems[0].index).toBe(0)
      expect(virtualItems[virtualItems.length - 1].index).toBe(6)
    })

    it('should include overscan items', () => {
      const { result } = renderHook(() =>
        useVirtualList(mockItems, { ...defaultConfig, overscan: 2 })
      )

      const { virtualItems } = result.current

      // Should include overscan items
      expect(virtualItems.length).toBeGreaterThan(7) // more than just visible items
      expect(virtualItems[0].index).toBe(0) // starts from beginning with overscan
    })

    it('should handle empty items array', () => {
      const { result } = renderHook(() => useVirtualList([], defaultConfig))

      const { virtualItems, totalHeight } = result.current

      expect(virtualItems).toEqual([])
      expect(totalHeight).toBe(0)
    })

    it('should handle small item count', () => {
      const smallItems = createMockItems(3)
      const { result } = renderHook(() =>
        useVirtualList(smallItems, defaultConfig)
      )

      const { virtualItems, totalHeight } = result.current

      expect(virtualItems).toHaveLength(3)
      expect(totalHeight).toBe(3 * 50)
      expect(virtualItems.map((item) => item.index)).toEqual([0, 1, 2])
    })
  })

  describe('item positioning', () => {
    it('should position items correctly', () => {
      const { result } = renderHook(() =>
        useVirtualList(mockItems, defaultConfig)
      )

      const { virtualItems } = result.current

      virtualItems.forEach((virtualItem, arrayIndex) => {
        const expectedTop = virtualItem.index * 50
        expect(virtualItem.style.top).toBe(expectedTop)
        expect(virtualItem.style.left).toBe(0)
        expect(virtualItem.style.right).toBe(0)
        expect(virtualItem.style.height).toBe(50)
        expect(virtualItem.style.position).toBe('absolute')
      })
    })

    it('should maintain correct item references', () => {
      const { result } = renderHook(() =>
        useVirtualList(mockItems, defaultConfig)
      )

      const { virtualItems } = result.current

      virtualItems.forEach((virtualItem) => {
        expect(virtualItem.item).toBe(mockItems[virtualItem.index])
        expect(virtualItem.item.id).toBe(virtualItem.index)
        expect(virtualItem.item.name).toBe(`Item ${virtualItem.index}`)
      })
    })
  })

  describe('scrollToIndex', () => {
    it('should provide scrollToIndex function', () => {
      const { result } = renderHook(() =>
        useVirtualList(mockItems, defaultConfig)
      )

      expect(typeof result.current.scrollToIndex).toBe('function')
    })

    it('should update scroll position when scrollToIndex is called', () => {
      const { result } = renderHook(() =>
        useVirtualList(mockItems, defaultConfig)
      )

      act(() => {
        result.current.scrollToIndex(10)
      })

      const { virtualItems } = result.current

      // Should now show items around index 10
      const visibleIndices = virtualItems.map((item) => item.index)
      expect(visibleIndices).toContain(10)
    })

    it('should scroll to container element if available', () => {
      // Create a mock container
      const container = document.createElement('div')
      container.setAttribute('data-virtual-list-container', '')
      container.scrollTop = 0
      document.body.appendChild(container)

      const { result } = renderHook(() =>
        useVirtualList(mockItems, defaultConfig)
      )

      act(() => {
        result.current.scrollToIndex(20)
      })

      // Container should be scrolled
      expect(container.scrollTop).toBe(20 * 50) // index * itemHeight
    })

    it('should handle scrolling to edge indices', () => {
      const { result } = renderHook(() =>
        useVirtualList(mockItems, defaultConfig)
      )

      // Scroll to last item
      act(() => {
        result.current.scrollToIndex(99)
      })

      const { virtualItems } = result.current
      const visibleIndices = virtualItems.map((item) => item.index)
      expect(Math.max(...visibleIndices)).toBe(99)

      // Scroll to first item
      act(() => {
        result.current.scrollToIndex(0)
      })

      const { virtualItems: newVirtualItems } = result.current
      const newVisibleIndices = newVirtualItems.map((item) => item.index)
      expect(Math.min(...newVisibleIndices)).toBe(0)
    })
  })

  describe('scroll event handling', () => {
    it('should update virtual items when container scrolls', () => {
      // Create container with scroll event capability
      const container = document.createElement('div')
      container.setAttribute('data-virtual-list-container', '')
      container.scrollTop = 0
      document.body.appendChild(container)

      const { result } = renderHook(() =>
        useVirtualList(mockItems, defaultConfig)
      )

      const initialItems = result.current.virtualItems.map((item) => item.index)

      // Simulate scroll event
      act(() => {
        container.scrollTop = 250 // Scroll down 250px
        const scrollEvent = new Event('scroll')
        container.dispatchEvent(scrollEvent)
      })

      const newItems = result.current.virtualItems.map((item) => item.index)
      expect(newItems).not.toEqual(initialItems)
      // Items should be shifted down due to scroll
      expect(newItems.some((index) => index > Math.max(...initialItems))).toBe(
        true
      )
    })

    it('should ignore scroll events from non-container elements', () => {
      // Create non-container element
      const nonContainer = document.createElement('div')
      document.body.appendChild(nonContainer)

      const { result } = renderHook(() =>
        useVirtualList(mockItems, defaultConfig)
      )

      const initialItems = result.current.virtualItems.map((item) => item.index)

      // Simulate scroll event on non-container
      act(() => {
        const scrollEvent = new Event('scroll')
        Object.defineProperty(scrollEvent, 'target', {
          value: nonContainer,
          writable: false,
        })
        nonContainer.dispatchEvent(scrollEvent)
      })

      const newItems = result.current.virtualItems.map((item) => item.index)
      expect(newItems).toEqual(initialItems) // Should not change
    })
  })

  describe('configuration options', () => {
    it('should respect different item heights', () => {
      const { result } = renderHook(() =>
        useVirtualList(mockItems, { ...defaultConfig, itemHeight: 100 })
      )

      const { virtualItems, totalHeight } = result.current

      expect(totalHeight).toBe(100 * 100) // 100 items * 100px height
      expect(virtualItems[0].style.height).toBe(100)
      if (virtualItems[1]) {
        expect(virtualItems[1].style.top).toBe(100)
      }
    })

    it('should respect different container heights', () => {
      const { result } = renderHook(() =>
        useVirtualList(mockItems, { ...defaultConfig, containerHeight: 600 })
      )

      const { virtualItems } = result.current

      // With 600px container and 50px items, should show more items
      const visibleItemCount = Math.ceil(600 / 50)
      expect(virtualItems.length).toBeGreaterThanOrEqual(visibleItemCount)
    })

    it('should respect different overscan values', () => {
      const withOverscan = renderHook(() =>
        useVirtualList(mockItems, { ...defaultConfig, overscan: 10 })
      )

      const withoutOverscan = renderHook(() =>
        useVirtualList(mockItems, { ...defaultConfig, overscan: 0 })
      )

      expect(withOverscan.result.current.virtualItems.length).toBeGreaterThan(
        withoutOverscan.result.current.virtualItems.length
      )
    })
  })

  describe('performance and memoization', () => {
    it('should memoize virtual items correctly', () => {
      const { result, rerender } = renderHook(
        ({ items }) => useVirtualList(items, defaultConfig),
        { initialProps: { items: mockItems } }
      )

      const initialVirtualItems = result.current.virtualItems

      // Rerender with same items - should return same virtual items reference
      rerender({ items: mockItems })
      expect(result.current.virtualItems).toBe(initialVirtualItems)

      // Rerender with different items - should return different virtual items
      const newItems = createMockItems(50)
      rerender({ items: newItems })
      expect(result.current.virtualItems).not.toBe(initialVirtualItems)
    })

    it('should handle items array changes', () => {
      const { result, rerender } = renderHook(
        ({ items }) => useVirtualList(items, defaultConfig),
        { initialProps: { items: mockItems } }
      )

      expect(result.current.totalHeight).toBe(100 * 50)

      // Update with fewer items
      const fewerItems = createMockItems(50)
      rerender({ items: fewerItems })
      expect(result.current.totalHeight).toBe(50 * 50)

      // Update with more items
      const moreItems = createMockItems(200)
      rerender({ items: moreItems })
      expect(result.current.totalHeight).toBe(200 * 50)
    })
  })
})

describe('usePaginatedSearch', () => {
  const mockItems = createMockItems(100)
  const searchFields = ['name', 'description'] as Array<
    keyof (typeof mockItems)[0]
  >

  describe('basic functionality', () => {
    it('should return all items when no search query', () => {
      const { result } = renderHook(() =>
        usePaginatedSearch(mockItems, '', searchFields, 10)
      )

      const { currentItems, totalItems, totalPages } = result.current

      expect(currentItems).toHaveLength(10) // First page of 10
      expect(totalItems).toBe(100)
      expect(totalPages).toBe(10)
    })

    it('should filter items based on search query', () => {
      const { result } = renderHook(() =>
        usePaginatedSearch(mockItems, 'Item 1', searchFields, 10)
      )

      const { currentItems, totalItems } = result.current

      // Should find items containing "Item 1" (1, 10, 11, 12, ..., 19, 100)
      expect(totalItems).toBeGreaterThan(0)
      expect(totalItems).toBeLessThan(100)

      // All current items should match the search
      currentItems.forEach((item) => {
        expect(
          item.name.toLowerCase().includes('item 1') ||
            item.description.toLowerCase().includes('item 1')
        ).toBe(true)
      })
    })

    it('should handle case-insensitive search', () => {
      const { result } = renderHook(() =>
        usePaginatedSearch(mockItems, 'ITEM 5', searchFields, 10)
      )

      const { totalItems } = result.current
      expect(totalItems).toBeGreaterThan(0)
    })

    it('should search across multiple fields', () => {
      const { result } = renderHook(() =>
        usePaginatedSearch(mockItems, 'Description', searchFields, 10)
      )

      const { totalItems } = result.current
      expect(totalItems).toBe(100) // All items have "Description" in description field
    })

    it('should handle empty search results', () => {
      const { result } = renderHook(() =>
        usePaginatedSearch(mockItems, 'nonexistent', searchFields, 10)
      )

      const { currentItems, totalItems, totalPages } = result.current

      expect(currentItems).toHaveLength(0)
      expect(totalItems).toBe(0)
      expect(totalPages).toBe(0)
    })
  })

  describe('pagination', () => {
    it('should handle pagination correctly', () => {
      const { result } = renderHook(() =>
        usePaginatedSearch(mockItems, '', searchFields, 10)
      )

      expect(result.current.currentPage).toBe(1)
      expect(result.current.hasNext).toBe(true)
      expect(result.current.hasPrev).toBe(false)

      // Go to next page
      act(() => {
        result.current.nextPage()
      })

      expect(result.current.currentPage).toBe(2)
      expect(result.current.hasNext).toBe(true)
      expect(result.current.hasPrev).toBe(true)

      // Go to last page
      act(() => {
        result.current.goToPage(10)
      })

      expect(result.current.currentPage).toBe(10)
      expect(result.current.hasNext).toBe(false)
      expect(result.current.hasPrev).toBe(true)
    })

    it('should handle previous page navigation', () => {
      const { result } = renderHook(() =>
        usePaginatedSearch(mockItems, '', searchFields, 10)
      )

      // Go to page 3 first
      act(() => {
        result.current.goToPage(3)
      })

      expect(result.current.currentPage).toBe(3)

      // Go to previous page
      act(() => {
        result.current.prevPage()
      })

      expect(result.current.currentPage).toBe(2)
    })

    it('should not go beyond page boundaries', () => {
      const { result } = renderHook(() =>
        usePaginatedSearch(mockItems, '', searchFields, 10)
      )

      // Try to go to page 0
      act(() => {
        result.current.goToPage(0)
      })

      expect(result.current.currentPage).toBe(1) // Should stay at 1

      // Try to go beyond last page
      act(() => {
        result.current.goToPage(15)
      })

      expect(result.current.currentPage).toBe(1) // Should stay at 1 (invalid page)

      // Try prevPage on first page
      act(() => {
        result.current.prevPage()
      })

      expect(result.current.currentPage).toBe(1) // Should stay at 1

      // Go to last page and try nextPage
      act(() => {
        result.current.goToPage(10)
      })

      expect(result.current.currentPage).toBe(10) // Should be at last page

      act(() => {
        result.current.nextPage()
      })

      expect(result.current.currentPage).toBe(10) // Should stay at last page
    })

    it('should reset to first page when search changes', () => {
      const { result, rerender } = renderHook(
        ({ query }) => usePaginatedSearch(mockItems, query, searchFields, 10),
        { initialProps: { query: '' } }
      )

      // Go to page 3
      act(() => {
        result.current.goToPage(3)
      })

      expect(result.current.currentPage).toBe(3)

      // Change search query
      rerender({ query: 'Item 1' })

      expect(result.current.currentPage).toBe(1) // Should reset to first page
    })
  })

  describe('page calculations', () => {
    it('should calculate correct page counts for different page sizes', () => {
      const pageSize5 = renderHook(() =>
        usePaginatedSearch(mockItems, '', searchFields, 5)
      )

      const pageSize25 = renderHook(() =>
        usePaginatedSearch(mockItems, '', searchFields, 25)
      )

      expect(pageSize5.result.current.totalPages).toBe(20) // 100 / 5
      expect(pageSize25.result.current.totalPages).toBe(4) // 100 / 25
    })

    it('should handle page size larger than total items', () => {
      const { result } = renderHook(() =>
        usePaginatedSearch(mockItems, '', searchFields, 200)
      )

      expect(result.current.totalPages).toBe(1)
      expect(result.current.currentItems).toHaveLength(100)
      expect(result.current.hasNext).toBe(false)
    })

    it('should return correct items for each page', () => {
      const { result } = renderHook(() =>
        usePaginatedSearch(mockItems, '', searchFields, 10)
      )

      // First page should have items 0-9
      expect(result.current.currentItems.map((item) => item.id)).toEqual([
        0, 1, 2, 3, 4, 5, 6, 7, 8, 9,
      ])

      // Second page should have items 10-19
      act(() => {
        result.current.nextPage()
      })

      expect(result.current.currentItems.map((item) => item.id)).toEqual([
        10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
      ])
    })
  })

  describe('search functionality', () => {
    it('should ignore non-string fields', () => {
      const itemsWithMixedTypes = [
        { name: 'Item 1', value: 123, active: true },
        { name: 'Item 2', value: 456, active: false },
      ]

      const { result } = renderHook(() =>
        usePaginatedSearch(
          itemsWithMixedTypes,
          '123',
          ['name', 'value', 'active'] as any,
          10
        )
      )

      // Should not find any matches since 'value' and 'active' are not strings
      expect(result.current.totalItems).toBe(0)
    })

    it('should handle whitespace in search query', () => {
      const { result } = renderHook(() =>
        usePaginatedSearch(mockItems, '  Description  ', searchFields, 10)
      )

      // Should trim whitespace and find matches
      // All items have "Description" in their description field
      expect(result.current.totalItems).toBe(100)

      // Verify that the search actually found results
      expect(result.current.currentItems.length).toBe(10) // First page should have 10 items
    })

    it('should handle empty string search', () => {
      const { result } = renderHook(() =>
        usePaginatedSearch(mockItems, '', searchFields, 10)
      )

      expect(result.current.totalItems).toBe(100) // Should return all items
    })

    it('should handle whitespace-only search', () => {
      const { result } = renderHook(() =>
        usePaginatedSearch(mockItems, '   ', searchFields, 10)
      )

      expect(result.current.totalItems).toBe(100) // Should return all items
    })
  })

  describe('edge cases', () => {
    it('should handle empty items array', () => {
      const { result } = renderHook(() =>
        usePaginatedSearch([], '', searchFields, 10)
      )

      expect(result.current.currentItems).toHaveLength(0)
      expect(result.current.totalItems).toBe(0)
      expect(result.current.totalPages).toBe(0)
      expect(result.current.hasNext).toBe(false)
      expect(result.current.hasPrev).toBe(false)
    })

    it('should handle empty search fields', () => {
      const { result } = renderHook(() =>
        usePaginatedSearch(mockItems, 'Item 1', [], 10)
      )

      // Should not find any matches with no search fields
      expect(result.current.totalItems).toBe(0)
    })

    it('should handle single item pagination', () => {
      const singleItem = [{ name: 'Single Item', description: 'Only item' }]

      const { result } = renderHook(() =>
        usePaginatedSearch(singleItem, '', ['name'] as any, 10)
      )

      expect(result.current.currentItems).toHaveLength(1)
      expect(result.current.totalPages).toBe(1)
      expect(result.current.hasNext).toBe(false)
      expect(result.current.hasPrev).toBe(false)
    })
  })
})
