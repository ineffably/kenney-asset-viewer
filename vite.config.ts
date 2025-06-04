import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Custom plugin to serve generated files
    {
      name: 'serve-generated',
      configureServer(server) {
        // Serve generated directory at /generated
        server.middlewares.use('/generated', (req, res) => {
          // Remove '/generated' prefix and get the actual filename
          const fileName = req.url?.replace(/^\//, '') || ''
          const filePath = path.join(__dirname, 'generated', fileName)
          
          if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
            const content = fs.readFileSync(filePath)
            res.setHeader('Content-Type', 'application/json')
            res.setHeader('Cache-Control', 'no-cache')
            res.end(content)
          } else {
            res.statusCode = 404
            res.end('File not found')
          }
        })
      },
    },
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@/library': path.resolve(__dirname, './src/library'),
      '@/components': path.resolve(__dirname, './src/components'),
    },
  },
  server: {
    port: 3000,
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
    },
  },
  // Configure static file serving
  publicDir: 'public',
  // Add the generated directory as an additional static directory
  define: {
    __GENERATED_DIR__: JSON.stringify('/generated'),
  },
})
