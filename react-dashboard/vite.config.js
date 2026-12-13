import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' keeps asset paths relative, so the build works under /dashboard/
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: { outDir: '../dashboard', emptyOutDir: true },
})
