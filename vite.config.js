import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

// Produces a standalone dist/index.html + dist/assets/app.js that works:
// - when double-clicked from File Explorer (file://): classic <script> without crossorigin
//   avoids browser module/CORS blocking, and works offline with zero server needed.
// - in strict preview environments (CSP script-src 'self'): external script is allowed,
//   while inline <style> is permitted by style-src 'unsafe-inline'.
function standaloneBuildPlugin() {
  return {
    name: 'standalone-build',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist')
      const htmlPath = path.join(distDir, 'index.html')
      if (!fs.existsSync(htmlPath)) return

      let html = fs.readFileSync(htmlPath, 'utf-8')
      const cssFilesToRemove = []

      // Rewrite local JS bundles to a single classic script without type="module" or crossorigin.
      html = html.replace(/<script[^>]*\bsrc=["']([^"']+)["'][^>]*>\s*<\/script>/gi, (tag, src) => {
        if (/^https?:/i.test(src)) return tag
        const cleanSrc = src.replace(/^\.?\//, '')
        const base = path.basename(cleanSrc)
        const filePath = path.join(distDir, cleanSrc)
        if (!fs.existsSync(filePath)) return tag
        const targetRel = `assets/app.js`
        const targetPath = path.join(distDir, targetRel)
        if (filePath !== targetPath) fs.renameSync(filePath, targetPath)
        return `<script defer src="./${targetRel}"></script>`
      })

      // Inline local CSS bundles as <style>.
      html = html.replace(/<link[^>]*rel=["']stylesheet["'][^>]*>/gi, (tag) => {
        const hrefMatch = tag.match(/href=["']([^"']+)["']/i)
        if (!hrefMatch || /^https?:/i.test(hrefMatch[1])) return tag
        const filePath = path.join(distDir, hrefMatch[1].replace(/^\.?\//, ''))
        if (!fs.existsSync(filePath)) return tag
        const css = fs.readFileSync(filePath, 'utf-8')
        cssFilesToRemove.push(filePath)
        return `<style>\n${css}\n</style>`
      })

      html = html.replace(/<link[^>]*rel=["']modulepreload["'][^>]*>/gi, '')
      // Remove external Google Fonts links from standalone build (keeps it fully offline and CSP-clean).
      html = html.replace(/\s*<link[^>]*rel=["']preconnect["'][^>]*>/gi, '')
      html = html.replace(/\s*<link[^>]*href=["']https:\/\/fonts\.googleapis\.com[^"']*["'][^>]*>/gi, '')
      // Remove the source-file redirect helper from the standalone build itself.
      html = html.replace(/\s*<script id="file-open-redirect">[\s\S]*?<\/script>/i, '')

      fs.writeFileSync(htmlPath, html, 'utf-8')
      for (const file of cssFilesToRemove) {
        try { fs.unlinkSync(file) } catch { /* ignore cleanup errors */ }
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), standaloneBuildPlugin()],
  base: './',
  build: {
    modulePreload: { polyfill: false },
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
        entryFileNames: 'assets/app.js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name][extname]',
      },
    },
  },
  server: {
    host: true,
    port: 5173,
    open: false,
  },
})
