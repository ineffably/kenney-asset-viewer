import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Add single file plugin for production builds
    process.env.NODE_ENV === 'production' &&
      viteSingleFile({
        removeViteModuleLoader: true,
        inlinePattern: [], // Inline all assets
        deleteInlinedFiles: true,
      }),
    // Custom plugin to serve generated files and assets
    {
      name: 'serve-assets',
      configureServer(server) {
        // Serve generated directory at /generated
        server.middlewares.use('/generated', (req, res) => {
          const startTime = Date.now()
          const fileName = req.url?.replace(/^\//, '') || ''
          const filePath = path.join(__dirname, 'generated', fileName)

          console.log(`[GENERATED] Requesting: ${fileName}`)

          if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
            const content = fs.readFileSync(filePath)
            const duration = Date.now() - startTime
            console.log(
              `[GENERATED] ✅ Served ${fileName} (${content.length} bytes) in ${duration}ms`
            )

            res.setHeader('Content-Type', 'application/json')
            res.setHeader('Cache-Control', 'no-cache')
            res.end(content)
          } else {
            const duration = Date.now() - startTime
            console.log(
              `[GENERATED] ❌ File not found: ${fileName} (${duration}ms)`
            )
            res.statusCode = 404
            res.end('File not found')
          }
        })

        // Serve Kenney assets from the assets directory
        server.middlewares.use('/assets', (req, res) => {
          const startTime = Date.now()
          // Decode URL to handle spaces in filenames
          const assetPath = decodeURIComponent(
            req.url?.replace(/^\//, '') || ''
          )
          const fullPath = path.join(
            __dirname,
            'kenney-game-assets-all-in-1-3.0.0',
            assetPath
          )

          console.log(`[ASSETS] Requesting: ${assetPath}`)

          if (fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
            const ext = path.extname(fullPath).toLowerCase()
            const contentTypes: { [key: string]: string } = {
              '.png': 'image/png',
              '.jpg': 'image/jpeg',
              '.jpeg': 'image/jpeg',
              '.gif': 'image/gif',
              '.svg': 'image/svg+xml',
              '.webp': 'image/webp',
              '.mp3': 'audio/mpeg',
              '.wav': 'audio/wav',
              '.ogg': 'audio/ogg',
            }

            const contentType = contentTypes[ext] || 'application/octet-stream'
            const content = fs.readFileSync(fullPath)
            const duration = Date.now() - startTime

            console.log(
              `[ASSETS] ✅ Served ${assetPath} (${content.length} bytes, ${contentType}) in ${duration}ms`
            )

            res.setHeader('Content-Type', contentType)
            res.setHeader('Cache-Control', 'public, max-age=3600')
            res.end(content)
          } else {
            const duration = Date.now() - startTime
            console.log(
              `[ASSETS] ❌ Asset not found: ${assetPath} (${duration}ms)`
            )
            res.statusCode = 404
            res.end('Asset not found')
          }
        })
      },
    },
  ].filter(Boolean), // Remove falsy plugins
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@/library': path.resolve(__dirname, './src/library'),
      '@/components': path.resolve(__dirname, './src/components'),
    },
  },
  server: {
    port: 3001,
    open: true,
  },
  build: {
    // Copy generated files to dist during build
    rollupOptions: {
      external: [],
      plugins: [
        {
          name: 'copy-generated',
          generateBundle() {
            // This will copy generated files during build
          },
        },
      ],
      output: {
        // Configure output naming for single file
        entryFileNames: 'assets/[name].js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name].[ext]',
      },
    },
  },
  // Configure static file serving
  publicDir: 'public',
  // Add the generated directory as an additional static directory
  define: {
    __GENERATED_DIR__: JSON.stringify('/generated'),
  },
})
