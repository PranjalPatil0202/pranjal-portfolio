import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Fills absolute URLs for Open Graph / canonical tags.
 * Uses SITE_URL if set, otherwise Vercel's production domain.
 * If neither exists (local build), the absolute-URL tags are removed.
 */
function siteUrl(): Plugin {
  const raw =
    process.env.SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : '')
  const url = raw.replace(/\/$/, '')
  return {
    name: 'site-url',
    transformIndexHtml(html) {
      if (url) return html.replaceAll('__SITE_URL__', url)
      return html.replace(/^.*__SITE_URL__.*\n/gm, '')
    },
  }
}

export default defineConfig({
  base: './',
  // The lazy-loaded 3D chunk (three.js) is large by nature; it loads after first paint.
  build: { chunkSizeWarningLimit: 1100 },
  plugins: [react(), tailwindcss(), siteUrl()],
})
