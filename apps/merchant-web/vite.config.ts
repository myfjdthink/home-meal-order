import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@home-meal-order/shared': path.resolve(
        __dirname,
        '../../packages/shared/src',
      ),
      '@home-meal-order/ui': path.resolve(__dirname, '../../packages/ui/src'),
    },
  },
  server: {
    port: 1520,
    strictPort: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 1520,
    strictPort: true,
  },
});
