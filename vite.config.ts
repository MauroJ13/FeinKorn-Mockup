import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Basispfad für GitHub Pages:
// - Im Workflow wird BASE_PATH automatisch auf "/<repository-name>/" gesetzt.
// - Lokal (npm run dev / build) ist der Basispfad "/".
// - Für eine eigene Domain oder ein <user>.github.io-Repository BASE_PATH="/" setzen.
const base = process.env.BASE_PATH ?? '/'

export default defineConfig({
  base,
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
