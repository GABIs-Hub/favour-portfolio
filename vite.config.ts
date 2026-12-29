import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import vercel from './vercel.json' with { type: 'json' }

const siteHeaders = vercel.headers.find(({ source }) => source === '/(.*)')?.headers ?? []

export default defineConfig(({ isSsrBuild }) => ({
  appType: 'mpa',
  plugins: [react(), tailwindcss()],
  define: {
    __BUILD_MONTH__: JSON.stringify(new Date().toISOString().slice(0, 7)),
  },
  build: {
    copyPublicDir: !isSsrBuild,
    rolldownOptions: isSsrBuild ? {} : { input: ['index.html', '404.html'] },
  },
  // Preview with the production security headers, so a CSP violation shows up locally and in tests.
  preview: {
    headers: Object.fromEntries(siteHeaders.map(({ key, value }) => [key, value])),
  },
}))
