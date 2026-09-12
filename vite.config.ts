import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// La landing se publica bajo https://elcoati.com.ar/totaltech/
// Todos los assets se resuelven con esta base (ver src/utils/assets.ts).
export default defineConfig({
  base: '/totaltech/',
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    sourcemap: false,
    assetsInlineLimit: 2048,
    rollupOptions: {
      output: {
        manualChunks: {
          motion: ['framer-motion'],
        },
      },
    },
  },
  server: {
    port: 5173,
    open: false,
  },
})
