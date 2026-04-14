import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves the project under /<repo-name>/
export default defineConfig({
  plugins: [react()],
  base: '/claude-code-quick-app-demo-06/',
})
