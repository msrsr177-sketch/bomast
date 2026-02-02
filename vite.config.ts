
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './', // Ensures all asset paths are relative to the index.html location
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    // Ensure the build process handles the TypeScript entry point correctly
    rollupOptions: {
      input: {
        main: './index.html',
      },
    },
  },
});
