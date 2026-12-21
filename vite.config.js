import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import seoPrerender from './seo/prerender.mjs'

export default defineConfig({
  plugins: [react(), seoPrerender()],
  root: '.',
  build: {
    outDir: 'dist',
  },
  base: '/',
})
