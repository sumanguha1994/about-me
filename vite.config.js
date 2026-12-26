import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server : {
    port: 3000
  }
})


// 5174 default port. strictPort: true if custom port is busy.