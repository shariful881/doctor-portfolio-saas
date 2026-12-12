import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages-এ সাইট থাকবে /doctor-portfolio-saas/ পাথে
export default defineConfig({
  plugins: [react()],
  base: '/doctor-portfolio-saas/',
})
