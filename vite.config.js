import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    // Las llamadas a /api se reenvían al backend que corre en la misma máquina
    proxy: { '/api': 'http://localhost:8080' },
  },
  preview: {
    host: true,
    port: 5173,
    proxy: { '/api': 'http://localhost:8080' },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
    coverage: {
      provider: 'v8',
      include: ['src/utils/**', 'src/components/**', 'src/services/**', 'src/pages/**', 'src/App.jsx'],
    },
  },
})
