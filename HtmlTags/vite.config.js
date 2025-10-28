import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/ReactJs_41r/',   // 👈 Important for GitHub Pages
})
