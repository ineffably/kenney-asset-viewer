import {
  getCSSVariable,
  isDarkMode,
  getThemeColors,
} from '../../src/library/theme-utils'

// Store original values to restore after tests
const originalWindow = (global as any).window
const originalDocument = (global as any).document

// Mock getComputedStyle
const mockGetComputedStyle = (cssVariables: Record<string, string> = {}) => {
  const mockComputedStyle = {
    getPropertyValue: jest.fn((prop: string) => {
      const value = cssVariables[prop] || ''
      return value
    }),
  }

  ;(window as any).getComputedStyle = jest
    .fn()
    .mockReturnValue(mockComputedStyle)
  return mockComputedStyle
}

// Mock document for theme detection
const mockDocumentForTheme = (
  isDark: boolean = false,
  useDataAttribute: boolean = false
) => {
  const mockClassList = {
    contains: jest.fn((className: string) => {
      const result = !useDataAttribute && className === 'dark' ? isDark : false
      return result
    }),
  }

  const mockGetAttribute = jest.fn((attr: string) => {
    if (attr === 'data-theme') {
      return useDataAttribute ? (isDark ? 'dark' : 'light') : null
    }
    return null
  })

  // Override the document element methods
  Object.defineProperty(document.documentElement, 'classList', {
    value: mockClassList,
    configurable: true,
  })

  Object.defineProperty(document.documentElement, 'getAttribute', {
    value: mockGetAttribute,
    configurable: true,
  })
}

describe('getCSSVariable', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  afterEach(() => {
    // Restore original values
    ;(global as any).window = originalWindow
    ;(global as any).document = originalDocument
  })

  it('should return empty string when window is undefined (SSR)', () => {
    // Temporarily delete window
    const originalWindow = (global as any).window
    delete (global as any).window

    const result = getCSSVariable('--bg-primary')

    expect(result).toBe('')

    // Restore window
    ;(global as any).window = originalWindow
  })

  it('should get CSS variable value and trim it', () => {
    mockGetComputedStyle({
      '--bg-primary': '  #f5f5f5  ',
    })

    const result = getCSSVariable('--bg-primary')

    expect(window.getComputedStyle).toHaveBeenCalledWith(
      document.documentElement
    )
    expect(result).toBe('#f5f5f5')
  })

  it('should handle empty CSS variable values', () => {
    mockGetComputedStyle({})

    const result = getCSSVariable('--nonexistent-var')

    expect(result).toBe('')
  })

  it('should call getPropertyValue with correct variable name', () => {
    const mockComputedStyle = mockGetComputedStyle({
      '--custom-color': 'value',
    })

    getCSSVariable('--custom-color')

    expect(mockComputedStyle.getPropertyValue).toHaveBeenCalledWith(
      '--custom-color'
    )
  })
})

describe('isDarkMode', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  afterEach(() => {
    // Restore original values
    ;(global as any).window = originalWindow
    ;(global as any).document = originalDocument
  })

  it('should return false when window is undefined (SSR)', () => {
    // Temporarily delete window
    const originalWindow = (global as any).window
    delete (global as any).window

    const result = isDarkMode()

    expect(result).toBe(false)

    // Restore window
    ;(global as any).window = originalWindow
  })

  it('should return true when dark class is present', () => {
    mockDocumentForTheme(true, false) // dark mode via class

    const result = isDarkMode()

    expect(result).toBe(true)
  })

  it('should return true when data-theme is dark', () => {
    mockDocumentForTheme(true, true) // dark mode via data attribute

    const result = isDarkMode()

    expect(result).toBe(true)
  })

  it('should return true when both dark class and data-theme are set', () => {
    // Mock both class and attribute checks to return true
    const mockClassList = {
      contains: jest.fn((className: string) => className === 'dark'),
    }
    const mockGetAttribute = jest.fn((attr: string) =>
      attr === 'data-theme' ? 'dark' : null
    )

    Object.defineProperty(document.documentElement, 'classList', {
      value: mockClassList,
      configurable: true,
    })

    Object.defineProperty(document.documentElement, 'getAttribute', {
      value: mockGetAttribute,
      configurable: true,
    })

    const result = isDarkMode()

    expect(result).toBe(true)
  })

  it('should return false when neither dark class nor data-theme is set', () => {
    mockDocumentForTheme(false, false) // light mode

    const result = isDarkMode()

    expect(result).toBe(false)
  })

  it('should return false when data-theme is not dark', () => {
    mockDocumentForTheme(false, true) // light mode via data attribute

    const result = isDarkMode()

    expect(result).toBe(false)
  })

  it('should return true when dark class is present but data-theme is light', () => {
    // Mock class to return true but data-theme to return light
    const mockClassList = {
      contains: jest.fn((className: string) => className === 'dark'),
    }
    const mockGetAttribute = jest.fn((attr: string) =>
      attr === 'data-theme' ? 'light' : null
    )

    Object.defineProperty(document.documentElement, 'classList', {
      value: mockClassList,
      configurable: true,
    })

    Object.defineProperty(document.documentElement, 'getAttribute', {
      value: mockGetAttribute,
      configurable: true,
    })

    const result = isDarkMode()

    expect(result).toBe(true) // Should return true because dark class is present
  })
})

describe('getThemeColors', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  afterEach(() => {
    // Restore original values
    ;(global as any).window = originalWindow
    ;(global as any).document = originalDocument
  })

  it('should return light theme colors with defaults when CSS variables are not available', () => {
    mockDocumentForTheme(false, false) // light mode
    mockGetComputedStyle({}) // no CSS variables

    const colors = getThemeColors()

    expect(colors).toEqual({
      bgPrimary: '#f5f5f5',
      bgSecondary: '#ffffff',
      textPrimary: '#000000d9',
      textSecondary: '#00000073',
      borderColor: '#f0f0f0',
      accentColor: '#1890ff',
      neutralBackground: '#f5f5f5',
    })
  })

  it('should return dark theme colors with dark neutralBackground', () => {
    mockDocumentForTheme(true, false) // dark mode
    mockGetComputedStyle({}) // no CSS variables

    const colors = getThemeColors()

    expect(colors.neutralBackground).toBe('#404040')
  })

  it('should use CSS variable values when available', () => {
    mockDocumentForTheme(false, false) // light mode
    const cssVariables = {
      '--bg-primary': '#custom-bg',
      '--bg-secondary': '#custom-secondary',
      '--text-primary': '#custom-text',
      '--text-secondary': '#custom-text-secondary',
      '--border-color': '#custom-border',
      '--accent-color': '#custom-accent',
    }
    mockGetComputedStyle(cssVariables)

    const colors = getThemeColors()

    expect(colors).toEqual({
      bgPrimary: '#custom-bg',
      bgSecondary: '#custom-secondary',
      textPrimary: '#custom-text',
      textSecondary: '#custom-text-secondary',
      borderColor: '#custom-border',
      accentColor: '#custom-accent',
      neutralBackground: '#f5f5f5', // light mode
    })
  })

  it('should mix CSS variables and defaults correctly', () => {
    mockDocumentForTheme(true, false) // dark mode
    const cssVariables = {
      '--bg-primary': '#custom-primary',
      '--accent-color': '#custom-accent',
      // Other variables missing, should use defaults
    }
    mockGetComputedStyle(cssVariables)

    const colors = getThemeColors()

    expect(colors).toEqual({
      bgPrimary: '#custom-primary',
      bgSecondary: '#ffffff', // default
      textPrimary: '#000000d9', // default
      textSecondary: '#00000073', // default
      borderColor: '#f0f0f0', // default
      accentColor: '#custom-accent',
      neutralBackground: '#404040', // dark mode
    })
  })

  it('should handle whitespace in CSS variable values', () => {
    mockDocumentForTheme(false, false) // light mode
    const cssVariables = {
      '--bg-primary': '  #trimmed-value  ',
    }
    mockGetComputedStyle(cssVariables)

    const colors = getThemeColors()

    expect(colors.bgPrimary).toBe('#trimmed-value')
  })
})
