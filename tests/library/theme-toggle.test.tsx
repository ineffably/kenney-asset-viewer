import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { ThemeToggle } from '../../src/library/theme-toggle'
import { ThemeProvider } from '../../src/library/theme-context'

// Mock antd components
jest.mock('antd', () => ({
  Button: ({ children, icon, onClick, 'aria-label': ariaLabel, ...props }: any) => (
    <button onClick={onClick} aria-label={ariaLabel} data-testid="theme-button" {...props}>
      {icon}
      {children}
    </button>
  ),
  Dropdown: ({ children, menu, trigger }: any) => (
    <div data-testid="dropdown">
      {children}
      <div data-testid="dropdown-menu" style={{ display: 'none' }}>
        {menu?.items?.map((item: any) => (
          <div
            key={item.key}
            data-testid={`menu-item-${item.key}`}
            onClick={() => menu?.onClick?.({ key: item.key })}
            style={{ cursor: 'pointer' }}
          >
            {item.label}
          </div>
        ))}
      </div>
    </div>
  ),
  Space: ({ children }: any) => <span data-testid="space">{children}</span>
}))

// Mock antd icons
jest.mock('@ant-design/icons', () => ({
  SunOutlined: () => <span data-testid="sun-icon">☀</span>,
  MoonOutlined: () => <span data-testid="moon-icon">🌙</span>,
  DesktopOutlined: () => <span data-testid="desktop-icon">🖥</span>
}))

// Mock window.matchMedia for ThemeProvider
const mockMatchMedia = jest.fn()
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: mockMatchMedia,
})

// Mock localStorage
const mockLocalStorage = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn()
}
Object.defineProperty(window, 'localStorage', {
  value: mockLocalStorage,
  writable: true
})

describe('ThemeToggle', () => {
  let mockMediaQuery: any

  beforeEach(() => {
    mockLocalStorage.getItem.mockReset()
    mockLocalStorage.setItem.mockReset()
    mockMatchMedia.mockReset()
    
    mockMediaQuery = {
      matches: false,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn()
    }
    mockMatchMedia.mockReturnValue(mockMediaQuery)
    
    document.documentElement.classList.remove('light', 'dark')
    document.documentElement.removeAttribute('data-theme')
  })

  const renderThemeToggle = (initialTheme = 'system') => {
    mockLocalStorage.getItem.mockReturnValue(initialTheme)
    
    return render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    )
  }

  describe('rendering', () => {
    it('should render theme toggle button', () => {
      renderThemeToggle()
      
      expect(screen.getByTestId('theme-button')).toBeInTheDocument()
      expect(screen.getByLabelText('Toggle theme')).toBeInTheDocument()
      expect(screen.getByTestId('dropdown')).toBeInTheDocument()
    })

    it('should show correct icon for light theme', () => {
      mockMediaQuery.matches = false
      renderThemeToggle('light')
      
      // Should have sun icon in button (plus one in dropdown menu)
      const sunIcons = screen.getAllByTestId('sun-icon')
      expect(sunIcons.length).toBe(2) // One in button, one in dropdown
      
      // Should have moon and desktop icons only in dropdown
      const moonIcons = screen.getAllByTestId('moon-icon')
      expect(moonIcons.length).toBe(1) // Only in dropdown
      
      const desktopIcons = screen.getAllByTestId('desktop-icon')
      expect(desktopIcons.length).toBe(1) // Only in dropdown
    })

    it('should show correct icon for dark theme', () => {
      renderThemeToggle('dark')
      
      // Should have moon icon in button (plus one in dropdown menu)
      const moonIcons = screen.getAllByTestId('moon-icon')
      expect(moonIcons.length).toBe(2) // One in button, one in dropdown
      
      // Should have sun and desktop icons only in dropdown
      const sunIcons = screen.getAllByTestId('sun-icon')
      expect(sunIcons.length).toBe(1) // Only in dropdown
      
      const desktopIcons = screen.getAllByTestId('desktop-icon')
      expect(desktopIcons.length).toBe(1) // Only in dropdown
    })

    it('should show desktop icon for system theme', () => {
      renderThemeToggle('system')
      
      // Should have desktop icon in button (plus one in dropdown menu)
      const desktopIcons = screen.getAllByTestId('desktop-icon')
      expect(desktopIcons.length).toBe(2) // One in button, one in dropdown
      
      // Should have sun and moon icons only in dropdown
      const sunIcons = screen.getAllByTestId('sun-icon')
      expect(sunIcons.length).toBe(1) // Only in dropdown
      
      const moonIcons = screen.getAllByTestId('moon-icon')
      expect(moonIcons.length).toBe(1) // Only in dropdown
    })

    it('should show correct icon for system theme with dark preference', () => {
      mockMediaQuery.matches = true
      renderThemeToggle('system')
      
      // Should still show desktop icon for system theme
      const desktopIcons = screen.getAllByTestId('desktop-icon')
      expect(desktopIcons.length).toBeGreaterThan(0)
    })
  })

  describe('dropdown menu', () => {
    it('should render all theme options in dropdown menu', () => {
      renderThemeToggle()
      
      expect(screen.getByTestId('menu-item-light')).toBeInTheDocument()
      expect(screen.getByTestId('menu-item-dark')).toBeInTheDocument()
      expect(screen.getByTestId('menu-item-system')).toBeInTheDocument()
    })

    it('should have correct labels for menu items', () => {
      renderThemeToggle()
      
      const lightItem = screen.getByTestId('menu-item-light')
      const darkItem = screen.getByTestId('menu-item-dark')
      const systemItem = screen.getByTestId('menu-item-system')
      
      expect(lightItem).toHaveTextContent('Light')
      expect(darkItem).toHaveTextContent('Dark')
      expect(systemItem).toHaveTextContent('System')
    })

    it('should contain icons in menu items', () => {
      renderThemeToggle()
      
      const lightItem = screen.getByTestId('menu-item-light')
      const darkItem = screen.getByTestId('menu-item-dark')
      const systemItem = screen.getByTestId('menu-item-system')
      
      expect(lightItem.querySelector('[data-testid="sun-icon"]')).toBeInTheDocument()
      expect(darkItem.querySelector('[data-testid="moon-icon"]')).toBeInTheDocument()
      expect(systemItem.querySelector('[data-testid="desktop-icon"]')).toBeInTheDocument()
    })
  })

  describe('theme switching', () => {
    it('should switch to light theme when light menu item is clicked', async () => {
      renderThemeToggle('dark')
      
      // Verify initial state - dark theme shows moon icon in button
      const moonIcons = screen.getAllByTestId('moon-icon')
      expect(moonIcons.length).toBe(2) // One in button, one in dropdown
      
      // Click light theme option
      fireEvent.click(screen.getByTestId('menu-item-light'))
      
      // Wait for theme change - should have sun icon in button
      await waitFor(() => {
        const sunIcons = screen.getAllByTestId('sun-icon')
        expect(sunIcons.length).toBe(2) // One in button, one in dropdown
      })
      
      expect(mockLocalStorage.setItem).toHaveBeenCalledWith('theme', 'light')
    })

    it('should switch to dark theme when dark menu item is clicked', async () => {
      renderThemeToggle('light')
      
      // Verify initial state - light theme shows sun icon in button
      const sunIcons = screen.getAllByTestId('sun-icon')
      expect(sunIcons.length).toBe(2) // One in button, one in dropdown
      
      // Click dark theme option
      fireEvent.click(screen.getByTestId('menu-item-dark'))
      
      // Wait for theme change - should have moon icon in button
      await waitFor(() => {
        const moonIcons = screen.getAllByTestId('moon-icon')
        expect(moonIcons.length).toBe(2) // One in button, one in dropdown
      })
      
      expect(mockLocalStorage.setItem).toHaveBeenCalledWith('theme', 'dark')
    })

    it('should switch to system theme when system menu item is clicked', async () => {
      renderThemeToggle('light')
      
      // Verify initial state - light theme shows sun icon in button
      const sunIcons = screen.getAllByTestId('sun-icon')
      expect(sunIcons.length).toBe(2) // One in button, one in dropdown
      
      // Click system theme option
      fireEvent.click(screen.getByTestId('menu-item-system'))
      
      // Wait for theme change
      await waitFor(() => {
        const desktopIcons = screen.getAllByTestId('desktop-icon')
        expect(desktopIcons.length).toBeGreaterThan(0)
      })
      
      expect(mockLocalStorage.setItem).toHaveBeenCalledWith('theme', 'system')
    })
  })

  describe('icon logic', () => {
    it('should show sun icon when theme is light', () => {
      renderThemeToggle('light')
      const sunIcons = screen.getAllByTestId('sun-icon')
      expect(sunIcons.length).toBeGreaterThan(0)
    })

    it('should show moon icon when theme is dark', () => {
      renderThemeToggle('dark')
      const moonIcons = screen.getAllByTestId('moon-icon')
      expect(moonIcons.length).toBeGreaterThan(0)
    })

    it('should show desktop icon when theme is system regardless of resolved theme', () => {
      // Test with light system preference
      mockMediaQuery.matches = false
      renderThemeToggle('system')
      let desktopIcons = screen.getAllByTestId('desktop-icon')
      expect(desktopIcons.length).toBeGreaterThan(0)
      
      // Re-render with dark system preference
      mockMediaQuery.matches = true
      renderThemeToggle('system')
      desktopIcons = screen.getAllByTestId('desktop-icon')
      expect(desktopIcons.length).toBeGreaterThan(0)
    })
  })

  describe('accessibility', () => {
    it('should have proper aria-label for the button', () => {
      renderThemeToggle()
      
      const button = screen.getByLabelText('Toggle theme')
      expect(button).toBeInTheDocument()
      expect(button).toHaveAttribute('aria-label', 'Toggle theme')
    })

    it('should be keyboard accessible', () => {
      renderThemeToggle()
      
      const button = screen.getByTestId('theme-button')
      expect(button).toBeInTheDocument()
      
      // Button should be focusable
      button.focus()
      expect(document.activeElement).toBe(button)
    })
  })

  describe('integration with ThemeProvider', () => {
    it('should reflect current theme state from provider', () => {
      mockLocalStorage.getItem.mockReturnValue('dark')
      
      render(
        <ThemeProvider>
          <ThemeToggle />
        </ThemeProvider>
      )
      
      const moonIcons = screen.getAllByTestId('moon-icon')
      expect(moonIcons.length).toBeGreaterThan(0)
    })

    it('should update when theme provider state changes', async () => {
      const { rerender } = renderThemeToggle('light')
      
      const sunIcons = screen.getAllByTestId('sun-icon')
      expect(sunIcons.length).toBeGreaterThan(0)
      
      // Simulate theme change through menu
      fireEvent.click(screen.getByTestId('menu-item-dark'))
      
      await waitFor(() => {
        const moonIcons = screen.getAllByTestId('moon-icon')
        expect(moonIcons.length).toBeGreaterThan(0)
      })
    })

    it('should handle system theme changes correctly', () => {
      mockMediaQuery.matches = false
      renderThemeToggle('system')
      
      // Should show desktop icon for system theme
      let desktopIcons = screen.getAllByTestId('desktop-icon')
      expect(desktopIcons.length).toBeGreaterThan(0)
      
      // Change system preference
      mockMediaQuery.matches = true
      
      // Icon should still be desktop since theme is 'system'
      desktopIcons = screen.getAllByTestId('desktop-icon')
      expect(desktopIcons.length).toBeGreaterThan(0)
    })
  })

  describe('error handling', () => {
    it('should handle missing ThemeProvider gracefully', () => {
      // Mock console.error to avoid test output noise
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation()
      
      expect(() => {
        render(<ThemeToggle />)
      }).toThrow('useTheme must be used within a ThemeProvider')
      
      consoleSpy.mockRestore()
    })
  })

  describe('edge cases', () => {
    it('should handle rapid theme switching', async () => {
      renderThemeToggle('system')
      
      // Rapidly switch themes
      fireEvent.click(screen.getByTestId('menu-item-light'))
      fireEvent.click(screen.getByTestId('menu-item-dark'))
      fireEvent.click(screen.getByTestId('menu-item-system'))
      
      await waitFor(() => {
        const desktopIcons = screen.getAllByTestId('desktop-icon')
        expect(desktopIcons.length).toBeGreaterThan(0)
      })
      
      expect(mockLocalStorage.setItem).toHaveBeenCalledWith('theme', 'light')
      expect(mockLocalStorage.setItem).toHaveBeenCalledWith('theme', 'dark')
      expect(mockLocalStorage.setItem).toHaveBeenCalledWith('theme', 'system')
    })

    it('should handle theme switching with different system preferences', async () => {
      // Start with light system preference
      mockMediaQuery.matches = false
      renderThemeToggle('system')
      
      const desktopIcons = screen.getAllByTestId('desktop-icon')
      expect(desktopIcons.length).toBeGreaterThan(0)
      
      // Switch to explicit dark
      fireEvent.click(screen.getByTestId('menu-item-dark'))
      
      await waitFor(() => {
        const moonIcons = screen.getAllByTestId('moon-icon')
        expect(moonIcons.length).toBeGreaterThan(0)
      })
      
      // Switch back to system (should still be desktop icon)
      fireEvent.click(screen.getByTestId('menu-item-system'))
      
      await waitFor(() => {
        const desktopIcons = screen.getAllByTestId('desktop-icon')
        expect(desktopIcons.length).toBeGreaterThan(0)
      })
    })

    it('should handle missing localStorage gracefully', async () => {
      // Mock environment without localStorage
      const originalLocalStorage = window.localStorage
      delete (window as any).localStorage
      
      renderThemeToggle()
      
      // Should still render without errors
      expect(screen.getByTestId('theme-button')).toBeInTheDocument()
      
      // Theme switching should not throw
      expect(() => {
        fireEvent.click(screen.getByTestId('menu-item-light'))
      }).not.toThrow()
      
      // Restore localStorage
      window.localStorage = originalLocalStorage
    })
  })
})