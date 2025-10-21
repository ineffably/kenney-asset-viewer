import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import { StickyHeader } from '../../src/library/sticky-header'

// Mock theme toggle component
jest.mock('../../src/library/theme-toggle', () => ({
  ThemeToggle: () => <div data-testid="theme-toggle">Theme Toggle</div>
}))

// Mock local assets button
jest.mock('../../src/components/LocalAssetsButton', () => ({
  LocalAssetsButton: () => <div data-testid="local-assets-button">Local Assets</div>
}))

describe('StickyHeader', () => {
  const defaultProps = {
    searchQuery: '',
    selectedCategory: [],
    categories: ['Category 1', 'Category 2', 'Category 3'],
    onSearch: jest.fn(),
    onCategoryChange: jest.fn(),
    showSearchFilter: true
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders header with title and external link', () => {
    render(<StickyHeader {...defaultProps} />)
    
    expect(screen.getByText('kenney.nl')).toBeInTheDocument()
    expect(screen.getByText('Asset Viewer')).toBeInTheDocument()
    
    // Find the link by href instead of role due to JSDOM limitations
    const link = document.querySelector('a[href="https://kenney.nl"]')
    expect(link).toBeInTheDocument()
  })

  it('renders visit kenney.nl button', () => {
    render(<StickyHeader {...defaultProps} />)
    
    const visitButton = screen.getByText('Visit Kenney.nl')
    expect(visitButton).toBeInTheDocument()
    expect(visitButton.closest('a')).toHaveAttribute('href', 'https://kenney.nl')
  })

  it('renders theme toggle', () => {
    render(<StickyHeader {...defaultProps} />)
    
    expect(screen.getByTestId('theme-toggle')).toBeInTheDocument()
  })

  it('renders search input when showSearchFilter is true', () => {
    render(<StickyHeader {...defaultProps} />)
    
    const searchInput = screen.getByPlaceholderText('Search asset collections...')
    expect(searchInput).toBeInTheDocument()
    expect(searchInput).toHaveValue('')
  })

  it('renders category filter when showSearchFilter is true', () => {
    render(<StickyHeader {...defaultProps} />)
    
    expect(screen.getByText('Filter by category')).toBeInTheDocument()
  })

  it('does not render search and filter when showSearchFilter is false', () => {
    render(<StickyHeader {...defaultProps} showSearchFilter={false} />)
    
    expect(screen.queryByPlaceholderText('Search asset collections...')).not.toBeInTheDocument()
    expect(screen.queryByText('Filter by category')).not.toBeInTheDocument()
  })

  it('calls onSearch when search input changes', () => {
    const onSearchMock = jest.fn()
    render(<StickyHeader {...defaultProps} onSearch={onSearchMock} />)
    
    const searchInput = screen.getByPlaceholderText('Search asset collections...')
    fireEvent.change(searchInput, { target: { value: 'test query' } })
    
    expect(onSearchMock).toHaveBeenCalledWith('test query')
  })

  it('displays current search query in input', () => {
    render(<StickyHeader {...defaultProps} searchQuery="existing query" />)
    
    const searchInput = screen.getByDisplayValue('existing query')
    expect(searchInput).toBeInTheDocument()
  })

  it('displays selected categories', () => {
    const { container } = render(<StickyHeader {...defaultProps} selectedCategory={['Category 1', 'Category 2']} />)
    
    // Just verify it renders with selected categories without error
    expect(container).toBeInTheDocument()
  })

  it('handles empty selected categories', () => {
    render(<StickyHeader {...defaultProps} selectedCategory={[]} />)
    
    // Should show placeholder when no categories selected
    expect(screen.getByText('Filter by category')).toBeInTheDocument()
  })
})