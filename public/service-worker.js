/**
 * Kenney Asset Viewer - Service Worker
 * Provides offline functionality and asset caching for PWA
 */

const CACHE_VERSION = 'v1.0.0'
const CACHE_NAME = `kenney-asset-viewer-${CACHE_VERSION}`
const DATA_CACHE = `kenney-data-${CACHE_VERSION}`

// Assets to cache on install (app shell)
const STATIC_ASSETS = [
  '/kenney-asset-viewer/',
  '/kenney-asset-viewer/index.html',
  '/kenney-asset-viewer/kenney-assets-3.1.0.json',
]

// Install event - cache static assets
self.addEventListener('install', (event) => {
  console.log('[Service Worker] Installing...', CACHE_VERSION)

  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[Service Worker] Caching app shell')
        return cache.addAll(STATIC_ASSETS)
      })
      .then(() => {
        // Force activation immediately
        return self.skipWaiting()
      })
  )
})

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('[Service Worker] Activating...', CACHE_VERSION)

  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames
            .filter((cacheName) => {
              // Delete old caches
              return cacheName.startsWith('kenney-') && cacheName !== CACHE_NAME && cacheName !== DATA_CACHE
            })
            .map((cacheName) => {
              console.log('[Service Worker] Deleting old cache:', cacheName)
              return caches.delete(cacheName)
            })
        )
      })
      .then(() => {
        // Take control of all pages immediately
        return self.clients.claim()
      })
  )
})

// Fetch event - serve from cache when possible
self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)

  // Skip non-GET requests
  if (request.method !== 'GET') {
    return
  }

  // Skip chrome-extension and other non-http(s) requests
  if (!url.protocol.startsWith('http')) {
    return
  }

  // Handle data JSON requests (network first, cache fallback)
  if (url.pathname.includes('/kenney-assets-') && url.pathname.endsWith('.json')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          // Clone response to cache
          const responseToCache = response.clone()
          caches.open(DATA_CACHE).then((cache) => {
            cache.put(request, responseToCache)
          })
          return response
        })
        .catch(() => {
          // Network failed, try cache
          return caches.match(request)
        })
    )
    return
  }

  // Handle app shell and static assets (cache first, network fallback)
  event.respondWith(
    caches.match(request)
      .then((cachedResponse) => {
        if (cachedResponse) {
          // Return cached version
          return cachedResponse
        }

        // Not in cache, fetch from network
        return fetch(request)
          .then((response) => {
            // Don't cache non-successful responses
            if (!response || response.status !== 200 || response.type === 'error') {
              return response
            }

            // Clone response to cache
            const responseToCache = response.clone()

            // Cache static assets
            if (url.pathname.match(/\.(js|css|png|jpg|jpeg|svg|gif|woff2?|ttf|eot)$/)) {
              caches.open(CACHE_NAME).then((cache) => {
                cache.put(request, responseToCache)
              })
            }

            return response
          })
          .catch((error) => {
            console.error('[Service Worker] Fetch failed:', error)

            // Could return a custom offline page here
            return new Response('Offline - content not available', {
              status: 503,
              statusText: 'Service Unavailable',
              headers: new Headers({
                'Content-Type': 'text/plain'
              })
            })
          })
      })
  )
})

// Handle messages from the app
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting()
  }

  if (event.data && event.data.type === 'CACHE_URLS') {
    event.waitUntil(
      caches.open(CACHE_NAME).then((cache) => {
        return cache.addAll(event.data.urls)
      })
    )
  }
})
