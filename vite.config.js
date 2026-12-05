import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Relative base keeps the build portable for GitHub Pages (project pages)
// and Cloudflare Pages at the same time.
export default defineConfig({
  //base: './',
  base: '/potofolio/',
  plugins: [react(), tailwindcss()],
})
