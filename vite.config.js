import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        // keep three.js in its own chunk so the page paints before the 3D loads
        manualChunks: { three: ['three'] },
      },
    },
  },
})
