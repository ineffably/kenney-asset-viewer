import '@testing-library/jest-dom'

// Mock window.matchMedia for Ant Design components
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(), // Deprecated
    removeListener: jest.fn(), // Deprecated
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
})

// Mock window.getComputedStyle for JSDOM
Object.defineProperty(window, 'getComputedStyle', {
  value: () => ({
    getPropertyValue: () => '',
    display: 'none',
    appearance: ['-webkit-appearance'],
    overflow: 'visible',
    width: '100px',
    height: '100px',
  }),
})

// Mock ResizeObserver
global.ResizeObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}))

// Mock IntersectionObserver
global.IntersectionObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}))

// Mock console warnings for cleaner test output
const originalWarn = console.warn
const originalError = console.error

beforeAll(() => {
  console.warn = jest.fn().mockImplementation((...args) => {
    const message = args[0]
    // Suppress specific Ant Design warnings in tests
    if (
      typeof message === 'string' &&
      (message.includes('[antd:') || 
       message.includes('Warning: [antd:') ||
       message.includes('validateDOMNesting'))
    ) {
      return
    }
    originalWarn(...args)
  })

  console.error = jest.fn().mockImplementation((...args) => {
    const message = args[0]
    // Suppress specific warnings in tests
    if (
      typeof message === 'string' &&
      (message.includes('Warning: [antd:') ||
       message.includes('validateDOMNesting') ||
       message.includes('Not implemented: window.getComputedStyle') ||
       message.includes('Error: Not implemented: window.getComputedStyle'))
    ) {
      return
    }
    originalError(...args)
  })
})

afterAll(() => {
  console.warn = originalWarn
  console.error = originalError
})
