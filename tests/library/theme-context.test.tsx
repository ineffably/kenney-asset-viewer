import React from 'react'
import { render, screen, act, fireEvent } from '@testing-library/react'
import { ThemeProvider, useTheme } from '../../src/library/theme-context'

// Mock window.matchMedia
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
  clear: jest.fn(),
}
Object.defineProperty(window, 'localStorage', {
  value: mockLocalStorage,
  writable: true,
})

// Test component that uses the theme context
const TestComponent = () => {
  const { theme, resolvedTheme, setTheme } = useTheme()

  return (
    <div>
      <div data-testid="theme">{theme}</div>
      <div data-testid="resolved-theme">{resolvedTheme}</div>
      <button onClick={() => setTheme('light')} data-testid="set-light">
        Set Light
      </button>
      <button onClick={() => setTheme('dark')} data-testid="set-dark">
        Set Dark
      </button>
      <button onClick={() => setTheme('system')} data-testid="set-system">
        Set System
      </button>
    </div>
  )
}

describe('ThemeProvider and useTheme', () => {
  let mockMediaQuery: any
  let mediaQueryListeners: ((e: any) => void)[]

  beforeEach(() => {
    // Reset mocks
    mockLocalStorage.getItem.mockReset()
    mockLocalStorage.setItem.mockReset()
    mockMatchMedia.mockReset()

    // Setup media query mock
    mediaQueryListeners = []
    mockMediaQuery = {
      matches: false,
      addEventListener: jest.fn((event, callback) => {
        if (event === 'change') {
          mediaQueryListeners.push(callback)
        }
      }),
      removeEventListener: jest.fn(),
    }
    mockMatchMedia.mockReturnValue(mockMediaQuery)

    // Reset document
    document.documentElement.classList.remove('light', 'dark')
    document.documentElement.removeAttribute('data-theme')
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  describe('initialization', () => {
    it('should initialize with system theme when no stored theme', () => {
      mockLocalStorage.getItem.mockReturnValue(null)
      mockMediaQuery.matches = false // light system theme

      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      )

      expect(screen.getByTestId('theme')).toHaveTextContent('system')
      expect(screen.getByTestId('resolved-theme')).toHaveTextContent('light')
    })

    it('should initialize with stored light theme', () => {
      mockLocalStorage.getItem.mockReturnValue('light')

      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      )

      expect(screen.getByTestId('theme')).toHaveTextContent('light')
      expect(screen.getByTestId('resolved-theme')).toHaveTextContent('light')
    })

    it('should initialize with stored dark theme', () => {
      mockLocalStorage.getItem.mockReturnValue('dark')

      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      )

      expect(screen.getByTestId('theme')).toHaveTextContent('dark')
      expect(screen.getByTestId('resolved-theme')).toHaveTextContent('dark')
    })

    it('should fall back to system theme for invalid stored values', () => {
      mockLocalStorage.getItem.mockReturnValue('invalid-theme')
      mockMediaQuery.matches = true // dark system theme

      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      )

      expect(screen.getByTestId('theme')).toHaveTextContent('system')
      expect(screen.getByTestId('resolved-theme')).toHaveTextContent('dark')
    })
  })

  describe('system theme detection', () => {
    it('should detect light system theme', () => {
      mockLocalStorage.getItem.mockReturnValue('system')
      mockMediaQuery.matches = false

      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      )

      expect(screen.getByTestId('resolved-theme')).toHaveTextContent('light')
    })

    it('should detect dark system theme', () => {
      mockLocalStorage.getItem.mockReturnValue('system')
      mockMediaQuery.matches = true

      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      )

      expect(screen.getByTestId('resolved-theme')).toHaveTextContent('dark')
    })

    it('should update when system theme changes', () => {
      mockLocalStorage.getItem.mockReturnValue('system')
      mockMediaQuery.matches = false

      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      )

      expect(screen.getByTestId('resolved-theme')).toHaveTextContent('light')

      // Simulate system theme change to dark
      act(() => {
        mockMediaQuery.matches = true
        mediaQueryListeners.forEach((listener) => listener({ matches: true }))
      })

      expect(screen.getByTestId('resolved-theme')).toHaveTextContent('dark')
    })
  })

  describe('theme setting', () => {
    it('should set light theme and update localStorage', () => {
      mockLocalStorage.getItem.mockReturnValue('system')

      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      )

      act(() => {
        fireEvent.click(screen.getByTestId('set-light'))
      })

      expect(screen.getByTestId('theme')).toHaveTextContent('light')
      expect(screen.getByTestId('resolved-theme')).toHaveTextContent('light')
      expect(mockLocalStorage.setItem).toHaveBeenCalledWith('theme', 'light')
    })

    it('should set dark theme and update localStorage', () => {
      mockLocalStorage.getItem.mockReturnValue('light')

      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      )

      act(() => {
        fireEvent.click(screen.getByTestId('set-dark'))
      })

      expect(screen.getByTestId('theme')).toHaveTextContent('dark')
      expect(screen.getByTestId('resolved-theme')).toHaveTextContent('dark')
      expect(mockLocalStorage.setItem).toHaveBeenCalledWith('theme', 'dark')
    })

    it('should set system theme and resolve to system preference', () => {
      mockLocalStorage.getItem.mockReturnValue('light')
      mockMediaQuery.matches = true // dark system theme

      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      )

      act(() => {
        fireEvent.click(screen.getByTestId('set-system'))
      })

      expect(screen.getByTestId('theme')).toHaveTextContent('system')
      expect(screen.getByTestId('resolved-theme')).toHaveTextContent('dark')
      expect(mockLocalStorage.setItem).toHaveBeenCalledWith('theme', 'system')
    })
  })

  describe('DOM updates', () => {
    it('should add light class to document element', () => {
      mockLocalStorage.getItem.mockReturnValue('light')

      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      )

      expect(document.documentElement.classList.contains('light')).toBe(true)
      expect(document.documentElement.classList.contains('dark')).toBe(false)
      expect(document.documentElement.getAttribute('data-theme')).toBe('light')
    })

    it('should add dark class to document element', () => {
      mockLocalStorage.getItem.mockReturnValue('dark')

      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      )

      expect(document.documentElement.classList.contains('dark')).toBe(true)
      expect(document.documentElement.classList.contains('light')).toBe(false)
      expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
    })

    it('should update DOM classes when theme changes', () => {
      mockLocalStorage.getItem.mockReturnValue('light')

      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      )

      expect(document.documentElement.classList.contains('light')).toBe(true)

      act(() => {
        fireEvent.click(screen.getByTestId('set-dark'))
      })

      expect(document.documentElement.classList.contains('dark')).toBe(true)
      expect(document.documentElement.classList.contains('light')).toBe(false)
      expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
    })

    it('should update DOM when system theme changes', () => {
      mockLocalStorage.getItem.mockReturnValue('system')
      mockMediaQuery.matches = false

      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      )

      expect(document.documentElement.classList.contains('light')).toBe(true)

      act(() => {
        mockMediaQuery.matches = true
        mediaQueryListeners.forEach((listener) => listener({ matches: true }))
      })

      expect(document.documentElement.classList.contains('dark')).toBe(true)
      expect(document.documentElement.classList.contains('light')).toBe(false)
      expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
    })
  })

  describe('SSR and edge cases', () => {
    it('should handle missing window in SSR', () => {
      // Save original window
      const originalWindow = global.window

      // Mock SSR environment
      delete (global as any).window

      // This should not throw
      expect(() => {
        render(
          <ThemeProvider>
            <TestComponent />
          </ThemeProvider>
        )
      }).not.toThrow()

      // Restore window
      global.window = originalWindow
    })

    it('should handle missing localStorage', () => {
      // Mock environment without localStorage
      const originalLocalStorage = window.localStorage
      delete (window as any).localStorage

      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      )

      // Should default to system theme
      expect(screen.getByTestId('theme')).toHaveTextContent('system')

      // Should not throw when setting theme
      expect(() => {
        act(() => {
          fireEvent.click(screen.getByTestId('set-light'))
        })
      }).not.toThrow()

      // Restore localStorage
      window.localStorage = originalLocalStorage
    })
  })

  describe('useTheme hook outside provider', () => {
    it('should throw error when used outside ThemeProvider', () => {
      // Mock console.error to avoid test output noise
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation()

      const ComponentOutsideProvider = () => {
        useTheme()
        return <div>Test</div>
      }

      expect(() => {
        render(<ComponentOutsideProvider />)
      }).toThrow('useTheme must be used within a ThemeProvider')

      consoleSpy.mockRestore()
    })
  })

  describe('cleanup', () => {
    it('should remove event listeners on unmount', () => {
      mockLocalStorage.getItem.mockReturnValue('system')

      const { unmount } = render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      )

      expect(mockMediaQuery.addEventListener).toHaveBeenCalledWith(
        'change',
        expect.any(Function)
      )

      unmount()

      expect(mockMediaQuery.removeEventListener).toHaveBeenCalledWith(
        'change',
        expect.any(Function)
      )
    })
  })

  describe('integration scenarios', () => {
    it('should handle complete workflow: system -> light -> dark -> system', () => {
      mockLocalStorage.getItem.mockReturnValue('system')
      mockMediaQuery.matches = false // light system

      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      )

      // Start with system (light)
      expect(screen.getByTestId('theme')).toHaveTextContent('system')
      expect(screen.getByTestId('resolved-theme')).toHaveTextContent('light')
      expect(document.documentElement.classList.contains('light')).toBe(true)

      // Switch to light
      act(() => {
        fireEvent.click(screen.getByTestId('set-light'))
      })
      expect(screen.getByTestId('theme')).toHaveTextContent('light')
      expect(screen.getByTestId('resolved-theme')).toHaveTextContent('light')

      // Switch to dark
      act(() => {
        fireEvent.click(screen.getByTestId('set-dark'))
      })
      expect(screen.getByTestId('theme')).toHaveTextContent('dark')
      expect(screen.getByTestId('resolved-theme')).toHaveTextContent('dark')
      expect(document.documentElement.classList.contains('dark')).toBe(true)

      // Back to system (should be light)
      act(() => {
        fireEvent.click(screen.getByTestId('set-system'))
      })
      expect(screen.getByTestId('theme')).toHaveTextContent('system')
      expect(screen.getByTestId('resolved-theme')).toHaveTextContent('light')
      expect(document.documentElement.classList.contains('light')).toBe(true)

      // Verify localStorage calls
      expect(mockLocalStorage.setItem).toHaveBeenCalledWith('theme', 'light')
      expect(mockLocalStorage.setItem).toHaveBeenCalledWith('theme', 'dark')
      expect(mockLocalStorage.setItem).toHaveBeenCalledWith('theme', 'system')
    })

    it('should handle system theme changes while in system mode', () => {
      mockLocalStorage.getItem.mockReturnValue('system')
      mockMediaQuery.matches = false

      render(
        <ThemeProvider>
          <TestComponent />
        </ThemeProvider>
      )

      expect(screen.getByTestId('resolved-theme')).toHaveTextContent('light')

      // System changes to dark
      act(() => {
        mockMediaQuery.matches = true
        mediaQueryListeners.forEach((listener) => listener({ matches: true }))
      })

      expect(screen.getByTestId('resolved-theme')).toHaveTextContent('dark')
      expect(document.documentElement.classList.contains('dark')).toBe(true)

      // System changes back to light
      act(() => {
        mockMediaQuery.matches = false
        mediaQueryListeners.forEach((listener) => listener({ matches: false }))
      })

      expect(screen.getByTestId('resolved-theme')).toHaveTextContent('light')
      expect(document.documentElement.classList.contains('light')).toBe(true)
    })
  })
})
