import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import path from "path"
import tailwindcss from "@tailwindcss/vite"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api':{
        target:'http://127.0.0.1:8000',
        changeOrigin:true,
        headers:{
          Origin:'http://127.0.0.1:8000',
        }
      }
    }
  },
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
})
