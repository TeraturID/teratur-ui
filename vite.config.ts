import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const PUBLIC_PWA_ASSETS = [
  '/manifest.webmanifest',
  '/offline.html',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/icon-maskable-512.png',
  '/icons/apple-touch-icon.png',
  '/fonts/Inter-latin.woff2',
  '/fonts/InterTight-latin.woff2',
  '/fonts/JetBrainsMono-latin.woff2',
  '/fonts/PlusJakartaSans-latin.woff2',
]

const pwaServiceWorkerPlugin = (): Plugin => ({
  name: 'teratur-pwa-service-worker',
  apply: 'build',
  enforce: 'post',
  generateBundle(_options, bundle) {
    const bundledAssets = Object.keys(bundle)
      .filter((fileName) => fileName !== 'sw.js' && !fileName.endsWith('.map'))
      .map((fileName) => `/${fileName}`)
    const precache = Array.from(
      new Set(['/', ...bundledAssets, ...PUBLIC_PWA_ASSETS]),
    )
    const cacheVersion = createHash('sha256')
      .update(JSON.stringify(precache))
      .digest('hex')
      .slice(0, 10)
    const template = fs.readFileSync(
      path.resolve(__dirname, 'src/shared/pwa/service-worker.template.js'),
      'utf8',
    )
    const source = template
      .replace('__PRECACHE_MANIFEST__', JSON.stringify(precache, null, 2))
      .replace('__CACHE_VERSION__', cacheVersion)
    this.emitFile({ type: 'asset', fileName: 'sw.js', source })
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    pwaServiceWorkerPlugin(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
