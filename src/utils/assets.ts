/**
 * Resolves a file living in `public/` against Vite's base path, so the same
 * build works at the domain root and under a GitHub Pages project subpath.
 */
export function publicUrl(path: string): string {
  const base = import.meta.env.BASE_URL || '/'
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`
}
