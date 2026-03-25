import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@lowcode-designer/core': resolve(__dirname, '../packages/core/src'),
      '@lowcode-designer/designer': resolve(__dirname, '../packages/designer/src'),
      '@lowcode-designer/renderer': resolve(__dirname, '../packages/renderer/src'),
      '@lowcode-designer/components': resolve(__dirname, '../packages/components/src'),
      '@lowcode-designer/utils': resolve(__dirname, '../packages/utils/src'),
    }
  },
  server: {
    port: 3000,
    open: true
  }
});
