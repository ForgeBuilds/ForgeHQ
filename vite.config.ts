import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import type { Plugin } from 'vite'
import { SITE_URL, seoRoutes, urlFor, type SeoRoute } from './seo-routes.ts'

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function injectMeta(html: string, route: SeoRoute): string {
  const url = urlFor(route)

  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${route.title}</title>`)
    .replace(
      /<meta name="description" content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${route.description}" />`,
    )
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`)
    .replace(
      /<meta property="og:title" content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${route.title}" />`,
    )
    .replace(
      /<meta property="og:description" content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${route.description}" />`,
    )
    .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}" />`)
    .replace(
      /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${route.title}" />`,
    )
    .replace(
      /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${route.description}" />`,
    )
    .replace(
      '</head>',
      `    <script type="application/ld+json">${JSON.stringify(route.schema)}</script>\n  </head>`,
    )
}

function seoAndSpaFallback(): Plugin {
  return {
    name: 'seo-and-spa-fallback',
    apply: 'build',
    closeBundle() {
      const outDir = resolve(import.meta.dirname, 'dist')
      const indexPath = resolve(outDir, 'index.html')

      if (!existsSync(indexPath)) return

      const baseHtml = readFileSync(indexPath, 'utf8')

      // GitHub Pages serves a folder's index.html with a 200 status. Writing one
      // per route turns the SPA deep links from 404s into real, indexable pages.
      for (const route of seoRoutes) {
        const html = injectMeta(baseHtml, route)

        if (!route.path) {
          writeFileSync(indexPath, html)
          continue
        }

        const routeDir = resolve(outDir, route.path)
        mkdirSync(routeDir, { recursive: true })
        writeFileSync(resolve(routeDir, 'index.html'), html)
      }

      // Regenerate the sitemap from the same route list so it can never drift.
      const lastmod = new Date().toISOString().slice(0, 10)
      const urls = seoRoutes
        .map((route) =>
          [
            '  <url>',
            `    <loc>${escapeXml(urlFor(route))}</loc>`,
            `    <lastmod>${lastmod}</lastmod>`,
            `    <changefreq>${route.changefreq}</changefreq>`,
            `    <priority>${route.priority}</priority>`,
            '  </url>',
          ].join('\n'),
        )
        .join('\n')

      writeFileSync(
        resolve(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      )

      // Unknown paths still fall back to the app shell (with a 404 status).
      copyFileSync(indexPath, resolve(outDir, '404.html'))

      console.log(
        `  ✔ SEO: ${seoRoutes.length} route pages, sitemap.xml (${SITE_URL}), and 404.html`,
      )
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoAndSpaFallback()],
  base: '/ForgeHQ/',
})
