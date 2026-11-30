import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * The site is deployed at the domain root by default. GitHub Pages project
 * sites live under `/<repository>/`, so CI passes `VITE_BASE` at build time.
 */
function normalizeBase(value: string | undefined): string {
  const base = value?.trim()
  if (!base || base === '/') return '/'
  return base.startsWith('/')
    ? base.endsWith('/')
      ? base
      : `${base}/`
    : `/${base.replace(/\/?$/, '/')}`
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'VITE_')

  return {
    base: normalizeBase(env.VITE_BASE),
    plugins: [react()],
    server: {
      host: '127.0.0.1',
      port: 5173,
      strictPort: false,
    },
    preview: {
      host: '127.0.0.1',
      port: 4174,
    },
    build: {
      target: 'es2020',
      cssCodeSplit: true,
      chunkSizeWarningLimit: 1100,
      rollupOptions: {
        output: {
          manualChunks: {
            three: ['three', '@react-three/fiber', '@react-three/drei'],
            react: ['react', 'react-dom'],
            motion: ['gsap'],
          },
        },
      },
    },
  }
})
