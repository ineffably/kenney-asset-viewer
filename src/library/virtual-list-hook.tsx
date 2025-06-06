import React, { useState, useEffect, useMemo } from 'react'

interface VirtualListConfig {
  itemHeight: number
  containerHeight: number
  overscan?: number
}

interface VirtualListResult<T> {
  virtualItems: Array<{
    index: number
    item: T
    style: React.CSSProperties
  }>
  totalHeight: number
  scrollToIndex: (index: number) => void
}

export function useVirtualList<T>(
  items: T[],
  config: VirtualListConfig
): VirtualListResult<T> {
  const { itemHeight, containerHeight, overscan = 5 } = config
  const [scrollTop, setScrollTop] = useState(0)

  const virtualItems = useMemo(() => {
    const startIndex = Math.max(
      0,
      Math.floor(scrollTop / itemHeight) - overscan
    )
    const endIndex = Math.min(
      items.length - 1,
      Math.ceil((scrollTop + containerHeight) / itemHeight) + overscan
    )

    const virtualItems = []
    for (let i = startIndex; i <= endIndex; i++) {
      virtualItems.push({
        index: i,
        item: items[i],
        style: {
          position: 'absolute',
          top: i * itemHeight,
          left: 0,
          right: 0,
          height: itemHeight,
        } as React.CSSProperties,
      })
    }

    return virtualItems
  }, [items, itemHeight, scrollTop, containerHeight, overscan])

  const totalHeight = items.length * itemHeight

  const scrollToIndex = (index: number) => {
    const targetScrollTop = index * itemHeight
    setScrollTop(targetScrollTop)

    // Scroll the actual container if available
    const container = document.querySelector('[data-virtual-list-container]')
    if (container) {
      container.scrollTop = targetScrollTop
    }
  }

  useEffect(() => {
    const handleScroll = (event: Event) => {
      const target = event.target as HTMLElement
      if (target?.dataset?.virtualListContainer !== undefined) {
        setScrollTop(target.scrollTop)
      }
    }

    const container = document.querySelector('[data-virtual-list-container]')
    if (container) {
      container.addEventListener('scroll', handleScroll)
      return () => container.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return {
    virtualItems,
    totalHeight,
    scrollToIndex,
  }
}

// Hook for pagination with search
export function usePaginatedSearch<T>(
  items: T[],
  searchQuery: string,
  searchFields: Array<keyof T>,
  pageSize = 50
) {
  const [currentPage, setCurrentPage] = useState(1)

  const filteredItems = useMemo(() => {
    if (!searchQuery.trim()) return items

    const lowerQuery = searchQuery.trim().toLowerCase()
    return items.filter((item) =>
      searchFields.some((field) => {
        const value = item[field]
        if (typeof value === 'string') {
          return value.toLowerCase().includes(lowerQuery)
        }
        return false
      })
    )
  }, [items, searchQuery, searchFields])

  const totalPages = Math.ceil(filteredItems.length / pageSize)
  const startIndex = (currentPage - 1) * pageSize
  const endIndex = startIndex + pageSize
  const currentItems = filteredItems.slice(startIndex, endIndex)

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page)
    }
  }

  const nextPage = () => goToPage(currentPage + 1)
  const prevPage = () => goToPage(currentPage - 1)

  // Reset to first page when search changes
  useEffect(() => {
    setCurrentPage(1)
  }, [searchQuery])

  return {
    currentItems,
    currentPage,
    totalPages,
    totalItems: filteredItems.length,
    hasNext: currentPage < totalPages,
    hasPrev: currentPage > 1,
    goToPage,
    nextPage,
    prevPage,
  }
}
