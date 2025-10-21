import React from 'react'
import ReactDOM from 'react-dom/client'
import { ConfigProvider, theme } from 'antd'
import App from './App.tsx'
import { ThemeProvider, useTheme } from './library/theme-context'
import { LocalAssetsProvider } from './library/local-assets-context'
import * as serviceWorkerRegistration from './services/serviceWorkerRegistration'
import './index.css'

function AppWithTheme() {
  const { resolvedTheme } = useTheme()

  return (
    <ConfigProvider
      theme={{
        algorithm:
          resolvedTheme === 'dark'
            ? theme.darkAlgorithm
            : theme.defaultAlgorithm,
      }}
    >
      <LocalAssetsProvider>
        <App />
      </LocalAssetsProvider>
    </ConfigProvider>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <AppWithTheme />
    </ThemeProvider>
  </React.StrictMode>
)

// Register service worker for PWA offline support
serviceWorkerRegistration.register({
  onSuccess: () => console.log('[PWA] Content is cached for offline use.'),
  onUpdate: () => console.log('[PWA] New content available; please refresh.'),
})
