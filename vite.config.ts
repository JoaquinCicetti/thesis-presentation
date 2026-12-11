import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  plugins: [react()],
  build: { outDir: 'build' },
  css: { preprocessorOptions: { scss: { api: 'modern-compiler', silenceDeprecations: ['import'] } } },
})
