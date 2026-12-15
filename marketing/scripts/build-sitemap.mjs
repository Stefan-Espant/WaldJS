#!/usr/bin/env node
// Generates dist/sitemap.xml by scanning the already-BUILT dist/ directory
// for real generated pages (any index.html), rather than src/pages/ source
// files. This must run after `wald build`, not before — that's already how
// it's wired into marketing/package.json's build script. Scanning the real
// output means dynamically-generated routes (e.g. changelog/[slug] resolved
// via getStaticPaths()) are included automatically, with no need to
// reimplement route resolution here.
//
// Pages with a noindex robots meta are left out. <lastmod> is only written for
// pages that carry a real date (article:published_time), because search engines
// ignore the field once it turns out to be just the build time.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'

const root = process.argv[2] ?? process.cwd()
const baseUrl = (process.argv[3] ?? 'https://waldjs.eu').replace(/\/$/, '')
const distDir = join(root, 'dist')

function escapeXml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function walkDir(dir) {
  const files = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...walkDir(full))
    } else if (entry.name === 'index.html') {
      files.push(full)
    }
  }
  return files
}

function fileToRoute(file) {
  const rel = relative(distDir, file).replace(/\\/g, '/')
  const withoutIndex = rel.slice(0, -'index.html'.length) // '' for the root page, 'about/' for nested
  return '/' + withoutIndex
}

function metaContent(html, attribute, name) {
  return html.match(new RegExp(`<meta ${attribute}="${name}" content="([^"]*)"`))?.[1]
}

const routes = walkDir(distDir)
  .map((file) => {
    const html = readFileSync(file, 'utf-8')
    return {
      path: fileToRoute(file).replace(/\/$/, '') || '/',
      noindex: /\bnoindex\b/.test(metaContent(html, 'name', 'robots') ?? ''),
      lastmod: metaContent(html, 'property', 'article:published_time'),
    }
  })
  .filter((route) => !route.noindex)
  .sort((a, b) => (a.path < b.path ? -1 : 1))

const urls = routes
  .map(({ path, lastmod }) => {
    const date = lastmod ? `<lastmod>${escapeXml(lastmod)}</lastmod>` : ''
    return `  <url><loc>${escapeXml(baseUrl + path)}</loc>${date}</url>`
  })
  .join('\n')

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`

writeFileSync(join(distDir, 'sitemap.xml'), xml)
console.log(`sitemap: ${routes.length} route${routes.length === 1 ? '' : 's'} -> dist/sitemap.xml`)
