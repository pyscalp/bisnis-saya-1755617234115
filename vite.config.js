import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    open: true, // Automatically open the browser
  },
  build: {
    outDir: 'dist', // Output directory for production build
    sourcemap: false, // Disable sourcemaps for production
  },
});