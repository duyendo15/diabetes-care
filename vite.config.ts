import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      // The API server, see server/index.ts. Same port as PORT in .env.
      '/api': 'http://localhost:3000',
    },
  },
})
