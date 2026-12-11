import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import siteConfig from './src/siteConfig.json'

// Thay %TOTAL_GAMES% trong index.html bằng số game trong src/siteConfig.json
const injectSiteConfig = (): Plugin => ({
  name: 'inject-site-config',
  transformIndexHtml: (html) => html.replace(/%TOTAL_GAMES%/g, String(siteConfig.totalGames)),
})

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), injectSiteConfig()],
  base: '/',
  // Nhúng file JSON lớn dạng JSON.parse("...") để trình duyệt parse nhanh hơn object literal
  json: { stringify: true },
})
