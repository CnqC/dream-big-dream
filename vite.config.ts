import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/@xyflow')) return 'vendor-xyflow';
          if (id.includes('node_modules')) return 'vendor-core';
          if (id.includes('src/data/curated-sources')) return 'data-sources';
          if (id.includes('src/data/curriculum-data')) return 'data-curriculum';
        },
      },
    },
  },
});
