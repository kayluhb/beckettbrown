import { defineConfig } from 'cf/config'

/**
 * Static assets are the Vite client build. The Cloudflare Vite plugin writes
 * them to `.cloudflare/output` and selects them, so there is no
 * `assets.directory` field.
 */
export default defineConfig({
  worker: {
    name: 'beckett-brown',
    // https://developers.cloudflare.com/workers/configuration/compatibility-dates/
    compatibilityDate: '2024-09-26',
    entrypoint: './server.ts',
    workersDev: true,
  },
})
