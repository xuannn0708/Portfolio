import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'
import { visualizer } from 'rollup-plugin-visualizer'

const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1]
const isUserOrOrganizationSite = repositoryName?.endsWith('.github.io')
const base = process.env.GITHUB_ACTIONS === 'true' && repositoryName && !isUserOrOrganizationSite
  ? `/${repositoryName}/`
  : '/'
const publicAssetPath = /(["'`(])\/(images|icons|audio|files)\//g

const githubPagesAssetPaths = {
  name: 'github-pages-public-asset-paths',
  apply: 'build',
  generateBundle(_options, bundle) {
    if (base === '/') return

    for (const output of Object.values(bundle)) {
      if (output.type === 'chunk') {
        output.code = output.code.replace(publicAssetPath, `$1${base}$2/`)
      } else if (output.fileName.endsWith('.css') && typeof output.source === 'string') {
        output.source = output.source.replace(publicAssetPath, `$1${base}$2/`)
      }
    }
  },
}

export default defineConfig({
  base,
  plugins: [
    react(),
    tailwindcss(),
    visualizer({
      filename: 'dist/stats.html',
      open: process.env.GITHUB_ACTIONS !== 'true',
      gzipSize: true,
      brotliSize: true,
    }),
    githubPagesAssetPaths,
  ],
  server: {
    open: true,
  },
  resolve: {
    alias: {
      '#components': resolve(dirname(fileURLToPath(import.meta.url)), 'src/components'),
      '#constants': resolve(dirname(fileURLToPath(import.meta.url)), 'src/constants'),
      '#store': resolve(dirname(fileURLToPath(import.meta.url)), 'src/store'),
      '#hoc': resolve(dirname(fileURLToPath(import.meta.url)), 'src/hoc'),
      '#windows': resolve(dirname(fileURLToPath(import.meta.url)), 'src/windows'),
    },
  },
  build: {
    minify: 'esbuild',
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-gsap': ['gsap'],
          'vendor-zustand': ['zustand'],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
})