/**
 * Rewrites the canonical/Open Graph/sitemap host after `vite build`.
 *
 * Locally the placeholder `https://your-domain.example/` is kept so the source
 * stays domain-agnostic. In CI, pass `SITE_URL` (for GitHub Pages the workflow
 * derives it from the repository) and every absolute URL is updated in `dist/`.
 *
 * Usage:  SITE_URL=https://user.github.io/repo/ npm run build
 */
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const PLACEHOLDER = 'https://your-domain.example/'
const rawSiteUrl = process.env.SITE_URL?.trim()

if (!rawSiteUrl) {
  console.log('[set-site-url] SITE_URL not set — keeping placeholder URLs.')
  process.exit(0)
}

const siteUrl = rawSiteUrl.endsWith('/') ? rawSiteUrl : `${rawSiteUrl}/`
const files = ['index.html', 'sitemap.xml', 'robots.txt']
let rewritten = 0

for (const file of files) {
  const path = join('dist', file)
  try {
    const contents = await readFile(path, 'utf8')
    if (!contents.includes(PLACEHOLDER)) continue
    await writeFile(path, contents.split(PLACEHOLDER).join(siteUrl), 'utf8')
    rewritten += 1
  } catch (error) {
    console.warn(`[set-site-url] skipped ${file}: ${error.message}`)
  }
}

console.log(`[set-site-url] ${rewritten} file(s) rewritten with ${siteUrl}`)
