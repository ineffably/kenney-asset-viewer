import { useEffect } from 'react'

interface KeyboardShortcutsProps {
  onBack?: () => void
  onSearch?: () => void
  onEscape?: () => void
  onHelp?: () => void
  enabled?: boolean
}

export const useKeyboardShortcuts = ({
  onBack,
  onSearch,
  onEscape,
  onHelp,
  enabled = true,
}: KeyboardShortcutsProps) => {
  useEffect(() => {
    if (!enabled) return

    const handleKeyDown = (event: KeyboardEvent) => {
      // Don't trigger shortcuts if user is typing in an input
      const activeElement = document.activeElement
      if (
        activeElement?.tagName === 'INPUT' ||
        activeElement?.tagName === 'TEXTAREA'
      ) {
        return
      }

      switch (event.key) {
        case 'Escape':
          event.preventDefault()
          onEscape?.()
          break
        case 'Backspace':
          if (!event.ctrlKey && !event.metaKey) {
            event.preventDefault()
            onBack?.()
          }
          break
        case '/':
          event.preventDefault()
          onSearch?.()
          break
        case '?':
          event.preventDefault()
          onHelp?.()
          break
        case 'h':
          if (event.ctrlKey || event.metaKey) {
            event.preventDefault()
            onHelp?.()
          }
          break
        default:
          break
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [onBack, onSearch, onEscape, onHelp, enabled])
}

export const KeyboardShortcutsHelp = () => {
  const shortcuts = [
    { key: 'Backspace', description: 'Go back' },
    { key: '/', description: 'Focus search' },
    { key: 'Escape', description: 'Close modal/go back' },
    { key: '?', description: 'Show help' },
    { key: 'Ctrl/Cmd + H', description: 'Show help' },
  ]

  return (
    <div style={{ padding: '16px' }}>
      <h3>Keyboard Shortcuts</h3>
      <div style={{ display: 'grid', gap: '8px' }}>
        {shortcuts.map((shortcut) => (
          <div
            key={shortcut.key}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <kbd
              style={{
                padding: '4px 8px',
                backgroundColor: '#f5f5f5',
                border: '1px solid #d9d9d9',
                borderRadius: '4px',
                fontFamily: 'monospace',
                fontSize: '12px',
              }}
            >
              {shortcut.key}
            </kbd>
            <span style={{ marginLeft: '16px', flex: 1 }}>
              {shortcut.description}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
} 