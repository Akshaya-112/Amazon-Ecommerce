
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

  server: {
    proxy: {
      '/product-service': {
        target: 'http://localhost:8080',
        changeOrigin: true
      },
      '/order-service': {
        target: 'http://localhost:8080',
        changeOrigin: true
      },
      '/user-service': {
        target: 'http://localhost:8080',
        changeOrigin: true
      },
      '/payment-service': {
        target: 'http://localhost:8080',
        changeOrigin: true
      },
      '/cart-service': {
        target: 'http://localhost:8080',
        changeOrigin: true
      }
    }
  }
})
