import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'path';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'robots.txt'],
      manifest: {
        name: 'MAke a GamE — Morality Tracker',
        short_name: 'MoralityTree',
        description: 'Interactive 34-Node Axiomatic Moral Reasoning Engine & Conscience Mirror',
        theme_color: '#0c0a09',
        background_color: '#0c0a09',
        display: 'standalone',
        orientation: 'portrait-primary',
        icons: [
          {
            src: '/favicon.ico',
            sizes: '64x64 32x32 24x24 16x16',
            type: 'image/x-icon'
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,json}'],
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.destination === 'document' || request.destination === 'script' || request.destination === 'style',
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'static-resources',
            }
          }
        ]
      }
    })
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      ...(process.env.VITE_PUBLIC_CLOUD_MODE === 'true' || process.env.npm_lifecycle_event === 'build:cloud' ? {
        [path.resolve(__dirname, './src/components/navigation/OrganismEmpathyTicker')]: path.resolve(__dirname, './src/components/stubs/EmptyStub.tsx')
      } : {})
    }
  },
  server: {
    port: 3000,
    host: true,
    proxy: {
      '/api/simulation': {
        target: 'http://127.0.0.1:8002',
        changeOrigin: true
      },
      '/api/dream': {
        target: 'http://127.0.0.1:8002',
        changeOrigin: true
      },
      '/api/asset': {
        target: 'http://127.0.0.1:8002',
        changeOrigin: true
      },
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true
      }
    }
  }
});
