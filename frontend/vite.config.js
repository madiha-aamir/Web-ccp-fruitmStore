// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  
  server: {
    proxy: {
     
      '/api': {
        target: 'http://localhost:5000', // ...woh is address par bhej di jaayegi (Aapka Backend)
        changeOrigin: true, 
        rewrite: (path) => path.replace(/^\/api/, ''), // /api ko hata dega
      },
    },
  },
});