/* Theme Utilities for CSS Variable Access */

/**
 * Get the computed value of a CSS variable
 * Useful for components rendered in portals (like modals) that might not inherit CSS variables
 */
export const getCSSVariable = (variableName: string): string => {
  if (typeof window === 'undefined') {
    return ''
  }

  const computedStyle = window.getComputedStyle(document.documentElement)
  return computedStyle.getPropertyValue(variableName).trim()
}

/**
 * Get the current background colors based on theme
 */
export const getThemeColors = () => {
  const isDark = isDarkMode()

  return {
    bgPrimary: getCSSVariable('--bg-primary') || '#f5f5f5',
    bgSecondary: getCSSVariable('--bg-secondary') || '#ffffff',
    textPrimary: getCSSVariable('--text-primary') || '#000000d9',
    textSecondary: getCSSVariable('--text-secondary') || '#00000073',
    borderColor: getCSSVariable('--border-color') || '#f0f0f0',
    accentColor: getCSSVariable('--accent-color') || '#1890ff',
    // Neutral gray for modal backgrounds - consistent across themes
    neutralBackground: isDark ? '#404040' : '#f5f5f5',
  }
}

/**
 * Check if dark mode is active
 */
export const isDarkMode = (): boolean => {
  if (typeof window === 'undefined') {
    return false
  }

  return (
    document.documentElement.classList.contains('dark') ||
    document.documentElement.getAttribute('data-theme') === 'dark'
  )
}
