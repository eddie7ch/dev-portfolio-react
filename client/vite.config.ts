import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages project site is served from /dev-portfolio-react/
  base: process.env.GITHUB_PAGES ? '/dev-portfolio-react/' : '/',
})
