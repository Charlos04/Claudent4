// vite.config.js (raíz del proyecto)
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Todo lo que empiece con /claudent-api lo reenvía a WAMP (http://localhost)
      '/claudent-api': {
        target: 'http://localhost',   // WAMP en puerto 80
        changeOrigin: true,
        // opcional: si tu PHP alguna vez redirige, esto reescribe el path
        // rewrite: (path) => path.replace(/^\/claudent-api/, '/claudent-api'),
      },
    },
  },
})
