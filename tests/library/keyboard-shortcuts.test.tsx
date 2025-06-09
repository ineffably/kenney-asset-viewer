import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import {
  useKeyboardShortcuts,
  KeyboardShortcutsHelp,
} from '../../src/library/keyboard-shortcuts'

// Test component that uses the keyboard shortcuts hook
const TestComponent = ({
  onBack,
  onSearch,
  onEscape,
  onHelp,
  enabled = true,
}: {
  onBack?: () => void
  onSearch?: () => void
  onEscape?: () => void
  onHelp?: () => void
  enabled?: boolean
}) => {
  useKeyboardShortcuts({
    onBack,
    onSearch,
    onEscape,
    onHelp,
    enabled,
  })

  return (
    <div>
      <div data-testid="component">Test Component</div>
      <input data-testid="input" placeholder="Test input" />
      <textarea data-testid="textarea" placeholder="Test textarea" />
    </div>
  )
}

describe('useKeyboardShortcuts', () => {
  let mockCallbacks: {
    onBack: jest.Mock
    onSearch: jest.Mock
    onEscape: jest.Mock
    onHelp: jest.Mock
  }

  beforeEach(() => {
    mockCallbacks = {
      onBack: jest.fn(),
      onSearch: jest.fn(),
      onEscape: jest.fn(),
      onHelp: jest.fn(),
    }
  })

  afterEach(() => {
    jest.clearAllMocks()
    // Clear any focused elements
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur()
    }
  })

  describe('basic shortcut functionality', () => {
    it('should call onEscape when Escape key is pressed', () => {
      render(<TestComponent {...mockCallbacks} />)

      fireEvent.keyDown(document, { key: 'Escape' })

      expect(mockCallbacks.onEscape).toHaveBeenCalledTimes(1)
      expect(mockCallbacks.onBack).not.toHaveBeenCalled()
      expect(mockCallbacks.onSearch).not.toHaveBeenCalled()
      expect(mockCallbacks.onHelp).not.toHaveBeenCalled()
    })

    it('should call onBack when Backspace key is pressed', () => {
      render(<TestComponent {...mockCallbacks} />)

      fireEvent.keyDown(document, { key: 'Backspace' })

      expect(mockCallbacks.onBack).toHaveBeenCalledTimes(1)
      expect(mockCallbacks.onEscape).not.toHaveBeenCalled()
      expect(mockCallbacks.onSearch).not.toHaveBeenCalled()
      expect(mockCallbacks.onHelp).not.toHaveBeenCalled()
    })

    it('should call onSearch when "/" key is pressed', () => {
      render(<TestComponent {...mockCallbacks} />)

      fireEvent.keyDown(document, { key: '/' })

      expect(mockCallbacks.onSearch).toHaveBeenCalledTimes(1)
      expect(mockCallbacks.onBack).not.toHaveBeenCalled()
      expect(mockCallbacks.onEscape).not.toHaveBeenCalled()
      expect(mockCallbacks.onHelp).not.toHaveBeenCalled()
    })

    it('should call onHelp when "?" key is pressed', () => {
      render(<TestComponent {...mockCallbacks} />)

      fireEvent.keyDown(document, { key: '?' })

      expect(mockCallbacks.onHelp).toHaveBeenCalledTimes(1)
      expect(mockCallbacks.onBack).not.toHaveBeenCalled()
      expect(mockCallbacks.onEscape).not.toHaveBeenCalled()
      expect(mockCallbacks.onSearch).not.toHaveBeenCalled()
    })

    it('should call onHelp when Ctrl+H is pressed', () => {
      render(<TestComponent {...mockCallbacks} />)

      fireEvent.keyDown(document, { key: 'h', ctrlKey: true })

      expect(mockCallbacks.onHelp).toHaveBeenCalledTimes(1)
      expect(mockCallbacks.onBack).not.toHaveBeenCalled()
      expect(mockCallbacks.onEscape).not.toHaveBeenCalled()
      expect(mockCallbacks.onSearch).not.toHaveBeenCalled()
    })

    it('should call onHelp when Cmd+H is pressed (Mac)', () => {
      render(<TestComponent {...mockCallbacks} />)

      fireEvent.keyDown(document, { key: 'h', metaKey: true })

      expect(mockCallbacks.onHelp).toHaveBeenCalledTimes(1)
    })
  })

  describe('modifier key handling', () => {
    it('should not call onBack when Ctrl+Backspace is pressed', () => {
      render(<TestComponent {...mockCallbacks} />)

      fireEvent.keyDown(document, { key: 'Backspace', ctrlKey: true })

      expect(mockCallbacks.onBack).not.toHaveBeenCalled()
    })

    it('should not call onBack when Cmd+Backspace is pressed', () => {
      render(<TestComponent {...mockCallbacks} />)

      fireEvent.keyDown(document, { key: 'Backspace', metaKey: true })

      expect(mockCallbacks.onBack).not.toHaveBeenCalled()
    })

    it('should not call onHelp when h is pressed without modifiers', () => {
      render(<TestComponent {...mockCallbacks} />)

      fireEvent.keyDown(document, { key: 'h' })

      expect(mockCallbacks.onHelp).not.toHaveBeenCalled()
    })
  })

  describe('input field prevention', () => {
    it('should not trigger shortcuts when typing in an input field', () => {
      render(<TestComponent {...mockCallbacks} />)

      const input = screen.getByTestId('input')
      input.focus()

      fireEvent.keyDown(document, { key: 'Escape' })
      fireEvent.keyDown(document, { key: 'Backspace' })
      fireEvent.keyDown(document, { key: '/' })
      fireEvent.keyDown(document, { key: '?' })
      fireEvent.keyDown(document, { key: 'h', ctrlKey: true })

      expect(mockCallbacks.onEscape).not.toHaveBeenCalled()
      expect(mockCallbacks.onBack).not.toHaveBeenCalled()
      expect(mockCallbacks.onSearch).not.toHaveBeenCalled()
      expect(mockCallbacks.onHelp).not.toHaveBeenCalled()
    })

    it('should not trigger shortcuts when typing in a textarea', () => {
      render(<TestComponent {...mockCallbacks} />)

      const textarea = screen.getByTestId('textarea')
      textarea.focus()

      fireEvent.keyDown(document, { key: 'Escape' })
      fireEvent.keyDown(document, { key: 'Backspace' })
      fireEvent.keyDown(document, { key: '/' })
      fireEvent.keyDown(document, { key: '?' })

      expect(mockCallbacks.onEscape).not.toHaveBeenCalled()
      expect(mockCallbacks.onBack).not.toHaveBeenCalled()
      expect(mockCallbacks.onSearch).not.toHaveBeenCalled()
      expect(mockCallbacks.onHelp).not.toHaveBeenCalled()
    })

    it('should trigger shortcuts when no input is focused', () => {
      render(<TestComponent {...mockCallbacks} />)

      // Focus on the component div (not an input)
      const component = screen.getByTestId('component')
      component.focus()

      fireEvent.keyDown(document, { key: 'Escape' })

      expect(mockCallbacks.onEscape).toHaveBeenCalledTimes(1)
    })
  })

  describe('enabled/disabled state', () => {
    it('should not trigger shortcuts when disabled', () => {
      render(<TestComponent {...mockCallbacks} enabled={false} />)

      fireEvent.keyDown(document, { key: 'Escape' })
      fireEvent.keyDown(document, { key: 'Backspace' })
      fireEvent.keyDown(document, { key: '/' })
      fireEvent.keyDown(document, { key: '?' })

      expect(mockCallbacks.onEscape).not.toHaveBeenCalled()
      expect(mockCallbacks.onBack).not.toHaveBeenCalled()
      expect(mockCallbacks.onSearch).not.toHaveBeenCalled()
      expect(mockCallbacks.onHelp).not.toHaveBeenCalled()
    })

    it('should trigger shortcuts when enabled (default)', () => {
      render(<TestComponent {...mockCallbacks} />)

      fireEvent.keyDown(document, { key: 'Escape' })

      expect(mockCallbacks.onEscape).toHaveBeenCalledTimes(1)
    })

    it('should trigger shortcuts when explicitly enabled', () => {
      render(<TestComponent {...mockCallbacks} enabled={true} />)

      fireEvent.keyDown(document, { key: 'Escape' })

      expect(mockCallbacks.onEscape).toHaveBeenCalledTimes(1)
    })
  })

  describe('optional callbacks', () => {
    it('should handle missing onBack callback', () => {
      const { onBack, ...otherCallbacks } = mockCallbacks

      expect(() => {
        render(<TestComponent {...otherCallbacks} />)
        fireEvent.keyDown(document, { key: 'Backspace' })
      }).not.toThrow()

      expect(mockCallbacks.onEscape).not.toHaveBeenCalled()
    })

    it('should handle missing onSearch callback', () => {
      const { onSearch, ...otherCallbacks } = mockCallbacks

      expect(() => {
        render(<TestComponent {...otherCallbacks} />)
        fireEvent.keyDown(document, { key: '/' })
      }).not.toThrow()
    })

    it('should handle missing onEscape callback', () => {
      const { onEscape, ...otherCallbacks } = mockCallbacks

      expect(() => {
        render(<TestComponent {...otherCallbacks} />)
        fireEvent.keyDown(document, { key: 'Escape' })
      }).not.toThrow()
    })

    it('should handle missing onHelp callback', () => {
      const { onHelp, ...otherCallbacks } = mockCallbacks

      expect(() => {
        render(<TestComponent {...otherCallbacks} />)
        fireEvent.keyDown(document, { key: '?' })
      }).not.toThrow()
    })

    it('should handle all missing callbacks', () => {
      expect(() => {
        render(<TestComponent />)
        fireEvent.keyDown(document, { key: 'Escape' })
        fireEvent.keyDown(document, { key: 'Backspace' })
        fireEvent.keyDown(document, { key: '/' })
        fireEvent.keyDown(document, { key: '?' })
      }).not.toThrow()
    })
  })

  describe('event prevention', () => {
    it('should prevent default behavior for shortcuts', () => {
      render(<TestComponent {...mockCallbacks} />)

      const escapeEvent = new KeyboardEvent('keydown', { key: 'Escape' })
      const preventDefaultSpy = jest.spyOn(escapeEvent, 'preventDefault')

      fireEvent(document, escapeEvent)

      expect(preventDefaultSpy).toHaveBeenCalled()
    })

    it('should prevent default for all shortcut keys', () => {
      render(<TestComponent {...mockCallbacks} />)

      const keys = ['Escape', 'Backspace', '/', '?']

      keys.forEach((key) => {
        const event = new KeyboardEvent('keydown', { key })
        const preventDefaultSpy = jest.spyOn(event, 'preventDefault')

        fireEvent(document, event)

        expect(preventDefaultSpy).toHaveBeenCalled()
      })
    })

    it('should prevent default for Ctrl+H', () => {
      render(<TestComponent {...mockCallbacks} />)

      const event = new KeyboardEvent('keydown', { key: 'h', ctrlKey: true })
      const preventDefaultSpy = jest.spyOn(event, 'preventDefault')

      fireEvent(document, event)

      expect(preventDefaultSpy).toHaveBeenCalled()
    })
  })

  describe('cleanup and memory leaks', () => {
    it('should remove event listeners on unmount', () => {
      const addEventListenerSpy = jest.spyOn(document, 'addEventListener')
      const removeEventListenerSpy = jest.spyOn(document, 'removeEventListener')

      const { unmount } = render(<TestComponent {...mockCallbacks} />)

      expect(addEventListenerSpy).toHaveBeenCalledWith(
        'keydown',
        expect.any(Function)
      )

      unmount()

      expect(removeEventListenerSpy).toHaveBeenCalledWith(
        'keydown',
        expect.any(Function)
      )

      addEventListenerSpy.mockRestore()
      removeEventListenerSpy.mockRestore()
    })

    it('should handle multiple mount/unmount cycles', () => {
      const addEventListenerSpy = jest.spyOn(document, 'addEventListener')
      const removeEventListenerSpy = jest.spyOn(document, 'removeEventListener')

      // Mount and unmount multiple times
      for (let i = 0; i < 3; i++) {
        const { unmount } = render(<TestComponent {...mockCallbacks} />)
        unmount()
      }

      expect(addEventListenerSpy).toHaveBeenCalledTimes(3)
      expect(removeEventListenerSpy).toHaveBeenCalledTimes(3)

      addEventListenerSpy.mockRestore()
      removeEventListenerSpy.mockRestore()
    })
  })

  describe('dependency changes', () => {
    it('should update event listener when callbacks change', () => {
      const initialCallbacks = { ...mockCallbacks }
      const { rerender } = render(<TestComponent {...initialCallbacks} />)

      fireEvent.keyDown(document, { key: 'Escape' })
      expect(initialCallbacks.onEscape).toHaveBeenCalledTimes(1)

      // Change the callback
      const newOnEscape = jest.fn()
      rerender(<TestComponent {...initialCallbacks} onEscape={newOnEscape} />)

      fireEvent.keyDown(document, { key: 'Escape' })
      expect(initialCallbacks.onEscape).toHaveBeenCalledTimes(1) // Still 1
      expect(newOnEscape).toHaveBeenCalledTimes(1) // New callback called
    })

    it('should update when enabled state changes', () => {
      const { rerender } = render(
        <TestComponent {...mockCallbacks} enabled={true} />
      )

      fireEvent.keyDown(document, { key: 'Escape' })
      expect(mockCallbacks.onEscape).toHaveBeenCalledTimes(1)

      // Disable shortcuts
      rerender(<TestComponent {...mockCallbacks} enabled={false} />)

      fireEvent.keyDown(document, { key: 'Escape' })
      expect(mockCallbacks.onEscape).toHaveBeenCalledTimes(1) // Still 1, not called again

      // Re-enable shortcuts
      rerender(<TestComponent {...mockCallbacks} enabled={true} />)

      fireEvent.keyDown(document, { key: 'Escape' })
      expect(mockCallbacks.onEscape).toHaveBeenCalledTimes(2) // Called again
    })
  })

  describe('edge cases', () => {
    it('should handle unknown keys gracefully', () => {
      render(<TestComponent {...mockCallbacks} />)

      expect(() => {
        fireEvent.keyDown(document, { key: 'UnknownKey' })
        fireEvent.keyDown(document, { key: 'F1' })
        fireEvent.keyDown(document, { key: 'Tab' })
      }).not.toThrow()

      // No callbacks should be triggered
      expect(mockCallbacks.onEscape).not.toHaveBeenCalled()
      expect(mockCallbacks.onBack).not.toHaveBeenCalled()
      expect(mockCallbacks.onSearch).not.toHaveBeenCalled()
      expect(mockCallbacks.onHelp).not.toHaveBeenCalled()
    })

    it('should handle special input types', () => {
      const SpecialInputComponent = () => {
        useKeyboardShortcuts(mockCallbacks)
        return (
          <div>
            <input type="password" data-testid="password" />
            <input type="email" data-testid="email" />
            <input type="number" data-testid="number" />
          </div>
        )
      }

      render(<SpecialInputComponent />)

      // Test each input type
      const inputs = ['password', 'email', 'number']
      inputs.forEach((inputType) => {
        const input = screen.getByTestId(inputType)
        input.focus()

        fireEvent.keyDown(document, { key: 'Escape' })
        expect(mockCallbacks.onEscape).not.toHaveBeenCalled()

        input.blur()
        mockCallbacks.onEscape.mockClear()
      })
    })
  })
})

describe('KeyboardShortcutsHelp', () => {
  it('should render all keyboard shortcuts', () => {
    render(<KeyboardShortcutsHelp />)

    expect(screen.getByText('Keyboard Shortcuts')).toBeInTheDocument()
    expect(screen.getByText('Backspace')).toBeInTheDocument()
    expect(screen.getByText('Go back')).toBeInTheDocument()
    expect(screen.getByText('/')).toBeInTheDocument()
    expect(screen.getByText('Focus search')).toBeInTheDocument()
    expect(screen.getByText('Escape')).toBeInTheDocument()
    expect(screen.getByText('Close modal/go back')).toBeInTheDocument()
    expect(screen.getByText('?')).toBeInTheDocument()
    expect(screen.getAllByText('Show help')).toHaveLength(2)
    expect(screen.getByText('Ctrl/Cmd + H')).toBeInTheDocument()
  })

  it('should render shortcuts with proper styling', () => {
    render(<KeyboardShortcutsHelp />)

    const kbdElements = screen.getAllByText((content, element) => {
      return element?.tagName === 'KBD'
    })

    expect(kbdElements.length).toBeGreaterThan(0)

    // Check that kbd elements have the expected styling
    kbdElements.forEach((kbd) => {
      expect(kbd).toHaveStyle({
        fontFamily: 'monospace',
        fontSize: '12px',
      })
    })
  })

  it('should render all expected shortcuts', () => {
    render(<KeyboardShortcutsHelp />)

    const expectedShortcuts = [
      { key: 'Backspace', description: 'Go back' },
      { key: '/', description: 'Focus search' },
      { key: 'Escape', description: 'Close modal/go back' },
      { key: '?', description: 'Show help' },
      { key: 'Ctrl/Cmd + H', description: 'Show help' },
    ]

    expectedShortcuts.forEach(({ key, description }) => {
      expect(screen.getByText(key)).toBeInTheDocument()
      // Use getAllByText for duplicate descriptions
      if (description === 'Show help') {
        expect(screen.getAllByText(description)).toHaveLength(2)
      } else {
        expect(screen.getByText(description)).toBeInTheDocument()
      }
    })
  })

  it('should have accessible structure', () => {
    render(<KeyboardShortcutsHelp />)

    // Should have a heading
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent(
      'Keyboard Shortcuts'
    )

    // Should have kbd elements for each shortcut
    const kbdElements = screen.getAllByText((content, element) => {
      return element?.tagName === 'KBD'
    })
    expect(kbdElements).toHaveLength(5)
  })
})
