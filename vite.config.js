import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            // Split Recharts out (heavy dependency)
            if (id.includes('recharts') || id.includes('d3') || id.includes('victory') || id.includes('resize-observer')) {
              return 'vendor-recharts';
            }
            // Split Lucide Icons out
            if (id.includes('lucide-react')) {
              return 'vendor-lucide';
            }
            // Split React core and router out
            if (
              id.includes('react-router-dom') || 
              id.includes('react-router') || 
              id.includes('@remix-run')
            ) {
              return 'vendor-react-router';
            }
            if (id.includes('react') || id.includes('react-dom')) {
              return 'vendor-react-core';
            }
            // Generic vendor bundle
            return 'vendor-core';
          }
        }
      }
    },
    chunkSizeWarningLimit: 800,
  }
})
