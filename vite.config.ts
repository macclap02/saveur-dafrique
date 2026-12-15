import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['tonoo-icon.png', 'tonoo-logo.png', 'apple-touch-icon.png', 'tonoo-pwa-192.png', 'tonoo-pwa-512.png'],
      workbox: {
        cleanupOutdatedCaches: true,
        skipWaiting: true,
        clientsClaim: true,
      },
      manifest: {
        id: '/tonoo-app',
        name: 'Tonoo',
        short_name: 'Tonoo',
        description: "L'héritage culinaire d'Afrique à travers les continents",
        lang: 'fr',
        theme_color: '#181A1E',
        background_color: '#181A1E',
        display: 'standalone',
        icons: [
          {
            src: '/tonoo-pwa-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/tonoo-pwa-512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: '/tonoo-pwa-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      }
    })
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    host: true,
    port: 3000,
  },
})
