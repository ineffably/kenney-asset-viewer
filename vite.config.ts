import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const isReleaseBuild = process.env.BUILD_MODE === 'release'
const isLocalViewer = process.env.BUILD_MODE === 'local-viewer'
const shouldEmbedData = isLocalViewer // Only embed for local viewer builds

// Plugin to embed generated JSON data for local viewer builds only
function embedDataPlugin() {
  return {
    name: 'embed-data',
    closeBundle() {
      // Check BUILD_MODE at execution time, not module load time
      const isLocalViewerBuild = process.env.BUILD_MODE === 'local-viewer'
      if (!isLocalViewerBuild) {
        console.log('[EMBED] Skipping data embedding (not a local-viewer build)')
        return
      }

      try {
        // First, rename dev.html to local-3.1.0.html
        const devHtmlPath = path.join(__dirname, 'local', 'dev.html')
        const localHtmlPath = path.join(__dirname, 'local', 'local-3.1.0.html')

        if (fs.existsSync(devHtmlPath)) {
          fs.renameSync(devHtmlPath, localHtmlPath)
          console.log('[EMBED] Renamed local/dev.html -> local/local-3.1.0.html')
        }

        // Use the consolidated data file from public folder
        const consolidatedDataPath = path.join(__dirname, 'public', 'kenney-assets-3.1.0.json')
        if (!fs.existsSync(consolidatedDataPath)) {
          throw new Error('Consolidated data file not found. Run: npm run generate-consolidated-data')
        }

        // Read the consolidated data
        const consolidatedContent = JSON.parse(fs.readFileSync(consolidatedDataPath, 'utf-8'))

        // Convert to the format expected by the app (collections object)
        const embeddedData = consolidatedContent.collections

        const htmlPath = localHtmlPath
        
        if (fs.existsSync(htmlPath)) {
          let originalHtml = fs.readFileSync(htmlPath, 'utf-8')
          const dataScript = `<script>window.__EMBEDDED_DATA__ = ${JSON.stringify(embeddedData)};</script>`
          
          // Inject data script into HTML head
          if (originalHtml.includes('<head>')) {
            originalHtml = originalHtml.replace('<head>', `<head>\n${dataScript}`)
          }
          else if (originalHtml.includes('<script')) {
            originalHtml = originalHtml.replace('<script', `${dataScript}\n<script`)
          }
          else if (originalHtml.includes('</head>')) {
            originalHtml = originalHtml.replace('</head>', `${dataScript}\n</head>`)
          }
          else if (originalHtml.includes('<html')) {
            originalHtml = originalHtml.replace(/(<html[^>]*>)/i, `$1\n${dataScript}`)
          }
          else {
            console.warn('[EMBED] ⚠️ Could not find suitable injection point, prepending to document')
            originalHtml = dataScript + '\n' + originalHtml
          }
          
          fs.writeFileSync(htmlPath, originalHtml, 'utf-8')
          const collectionCount = Object.keys(embeddedData).length
          console.log(`[EMBED] ✅ Embedded ${collectionCount} collections from consolidated data file`)
        } else {
          console.error('[EMBED] ❌ HTML file not found at:', htmlPath)
        }
      } catch (error) {
        console.error('[EMBED] ❌ Error embedding data:', error)
        throw error
      }
    }
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  // Set base path for GitHub Pages
  // Use '/' for local dev and root domain, '/kenney-asset-viewer/' for GitHub Pages
  base: process.env.GITHUB_PAGES === 'true' ? '/kenney-asset-viewer/' : '/',

  plugins: [
    react(),
    isLocalViewer && embedDataPlugin(),  // Only add plugin for local viewer builds
    (process.env.NODE_ENV === 'production' || isReleaseBuild || isLocalViewer) &&
      viteSingleFile({
        removeViteModuleLoader: true,
        inlinePattern: [],
        deleteInlinedFiles: true,
      }),
    {
      name: 'serve-assets',
      configureServer(server) {
        server.middlewares.use('/generated', (req, res) => {
          const startTime = Date.now()
          const fileName = req.url?.replace(/^\//, '') || ''
          const filePath = path.join(__dirname, 'data', '3.1.0', fileName)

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

        server.middlewares.use('/assets', (req, res) => {
          const startTime = Date.now()
          const assetPath = decodeURIComponent(
            req.url?.replace(/^\//, '') || ''
          )
          const fullPath = path.join(
            __dirname,
            '../_assets/itch.io/Kenney Game Assets All-in-1 3.1.0',
            assetPath
          )

          console.log(`[ASSETS] Requesting: ${assetPath}`)

          // Helper function to try finding texture files in common locations
          const findTextureFile = (originalPath: string): string | null => {
            // First try the original path
            if (fs.existsSync(originalPath) && fs.statSync(originalPath).isFile()) {
              return originalPath
            }

            // If it's a texture file (common extensions), try common texture subdirectories
            const fileName = path.basename(originalPath)
            const isTextureFile = /\.(png|jpg|jpeg|gif|bmp|tga|tiff|webp)$/i.test(fileName)
            
            if (isTextureFile) {
              const dirPath = path.dirname(originalPath)
              const possibleTexturePaths = [
                path.join(dirPath, 'Textures', fileName),
                path.join(dirPath, 'textures', fileName),
                path.join(dirPath, 'Materials', fileName),
                path.join(dirPath, 'materials', fileName),
                path.join(dirPath, 'Images', fileName),
                path.join(dirPath, 'images', fileName),
                path.join(path.dirname(dirPath), 'Textures', fileName),
                path.join(path.dirname(dirPath), 'textures', fileName),
              ]

              for (const texturePath of possibleTexturePaths) {
                if (fs.existsSync(texturePath) && fs.statSync(texturePath).isFile()) {
                  console.log(`[ASSETS] 🔍 Found texture at alternative path: ${path.relative(__dirname, texturePath)}`)
                  return texturePath
                }
              }
            }

            return null
          }

          const resolvedPath = findTextureFile(fullPath)

          if (resolvedPath) {
            const ext = path.extname(resolvedPath).toLowerCase()
            const contentTypes: { [key: string]: string } = {
              '.png': 'image/png',
              '.jpg': 'image/jpeg',
              '.jpeg': 'image/jpeg',
              '.gif': 'image/gif',
              '.svg': 'image/svg+xml',
              '.webp': 'image/webp',
              '.bmp': 'image/bmp',
              '.tiff': 'image/tiff',
              '.mp3': 'audio/mpeg',
              '.wav': 'audio/wav',
              '.ogg': 'audio/ogg',
              '.flac': 'audio/flac',
              '.aac': 'audio/aac',
              '.m4a': 'audio/mp4',
              '.mp4': 'video/mp4',
              '.webm': 'video/webm',
              '.avi': 'video/x-msvideo',
              '.mov': 'video/quicktime',
              '.mkv': 'video/x-matroska',
              // 3D model formats
              '.glb': 'model/gltf-binary',
              '.gltf': 'model/gltf+json',
              '.obj': 'text/plain',
              '.fbx': 'application/octet-stream',
              '.dae': 'model/vnd.collada+xml',
              '.stl': 'application/sla',
              '.3ds': 'application/x-3ds',
            }

            const contentType = contentTypes[ext] || 'application/octet-stream'
            const content = fs.readFileSync(resolvedPath)
            const duration = Date.now() - startTime

            const displayPath = resolvedPath === fullPath ? assetPath :
              `${assetPath} → ${path.relative(path.join(__dirname, '../_assets/itch.io/Kenney Game Assets All-in-1 3.1.0'), resolvedPath)}`

            console.log(
              `[ASSETS] ✅ Served ${displayPath} (${content.length} bytes, ${contentType}) in ${duration}ms`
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
  ].filter(Boolean),
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@/library': path.resolve(__dirname, './src/library'),
      '@/components': path.resolve(__dirname, './src/components'),
    },
  },
  server: {
    port: 3001,
    open: '/dev.html',
  },
  build: {
    outDir: isLocalViewer ? 'local' : 'dist',  // Local viewer to local/, GH Pages to dist/
    emptyOutDir: true,
    rollupOptions: {
      input: '/dev.html',  // Use dev.html as build entry point
      external: [],
      output: {
        entryFileNames: (isReleaseBuild || isLocalViewer) ? 'kenney-asset-viewer-v3.1.0.js' : 'assets/[name].js',
        chunkFileNames: (isReleaseBuild || isLocalViewer) ? 'kenney-asset-viewer-v3.1.0.js' : 'assets/[name].js',
        assetFileNames: (isReleaseBuild || isLocalViewer) ? 'kenney-asset-viewer-v3.1.0.[ext]' : 'assets/[name].[ext]',
      },
      plugins: [
        // Renaming is now handled in embedDataPlugin closeBundle hook
        isReleaseBuild && !isLocalViewer && {
          name: 'rename-html-gh-pages',
          closeBundle() {
            // Rename after all other plugins are done
            const devHtmlPath = path.join(__dirname, 'dist', 'dev.html')
            const indexHtmlPath = path.join(__dirname, 'dist', 'index.html')
            if (fs.existsSync(devHtmlPath)) {
              fs.renameSync(devHtmlPath, indexHtmlPath)
              console.log('[rename-html-gh-pages] Renamed dist/dev.html -> dist/index.html')
            }
          }
        }
      ].filter(Boolean),
    },
  },
  publicDir: 'public',
  define: {
    __GENERATED_DIR__: JSON.stringify('/generated'),
  },
})
