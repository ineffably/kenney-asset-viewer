import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const isReleaseBuild = process.env.BUILD_MODE === 'release'

// Plugin to embed generated JSON data for release builds
function embedDataPlugin() {
  return {
    name: 'embed-data',
    writeBundle(options: any, bundle: any) {
      if (!isReleaseBuild) return
      
      try {
        const generatedDir = path.join(__dirname, 'generated')
        if (!fs.existsSync(generatedDir)) {
          throw new Error('Generated directory not found. Run npm run generate-assets first.')
        }

        const jsonFiles = fs.readdirSync(generatedDir).filter(f => f.endsWith('.json'))
        const embeddedData: { [key: string]: any } = {}

        for (const jsonFile of jsonFiles) {
          const filePath = path.join(generatedDir, jsonFile)
          const content = JSON.parse(fs.readFileSync(filePath, 'utf-8'))
          embeddedData[jsonFile] = content
        }

        const outputDir = isReleaseBuild ? 'release' : 'dist'
        const htmlPath = path.join(__dirname, outputDir, 'index.html')
        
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
          console.log(`[EMBED] ✅ Embedded ${jsonFiles.length} JSON files into HTML`)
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
  plugins: [
    react(),
    isReleaseBuild && embedDataPlugin(),
    (process.env.NODE_ENV === 'production' || isReleaseBuild) &&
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

        server.middlewares.use('/assets', (req, res) => {
          const startTime = Date.now()
          const assetPath = decodeURIComponent(
            req.url?.replace(/^\//, '') || ''
          )
          const fullPath = path.join(
            __dirname,
            'kenney-game-assets-all-in-1-3.0.0',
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
              `${assetPath} → ${path.relative(path.join(__dirname, 'kenney-game-assets-all-in-1-3.0.0'), resolvedPath)}`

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
    open: true,
  },
  build: {
    outDir: isReleaseBuild ? 'release' : 'dist',
    rollupOptions: {
      external: [],
      output: {
        entryFileNames: isReleaseBuild ? 'kenney-asset-viewer-v3.0.0.js' : 'assets/[name].js',
        chunkFileNames: isReleaseBuild ? 'kenney-asset-viewer-v3.0.0.js' : 'assets/[name].js',
        assetFileNames: isReleaseBuild ? 'kenney-asset-viewer-v3.0.0.[ext]' : 'assets/[name].[ext]',
      },
      plugins: [
        isReleaseBuild && {
          name: 'rename-html',
          generateBundle(options: any, bundle: any) {
            const htmlFile = Object.keys(bundle).find(f => f.endsWith('.html'))
            if (htmlFile && htmlFile !== 'kenney-asset-viewer-v3.0.0.html') {
              bundle['kenney-asset-viewer-v3.0.0.html'] = bundle[htmlFile]
              delete bundle[htmlFile]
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
