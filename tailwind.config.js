/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#080B12',
        navy: '#101827',
        cyan: '#00D4FF',
        ice: '#7FE7FF',
        paper: '#F5F7FA',
        silver: '#8995A7',
      },
      fontFamily: {
        display: ['"Space Grotesk Variable"', '"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        label: '0.22em',
      },
      animation: {
        'scroll-cue': 'scroll-cue 2.4s cubic-bezier(0.65, 0, 0.35, 1) infinite',
        'fade-in': 'fade-in 0.9s ease forwards',
        'dialog-in': 'dialog-in 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'backdrop-in': 'backdrop-in 0.35s ease forwards',
        'pulse-dot': 'pulse-dot 2.8s ease-in-out infinite',
        'sound-bar': 'sound-bar 1.1s ease-in-out infinite',
      },
      keyframes: {
        'scroll-cue': {
          '0%': { transform: 'translateY(-100%)' },
          '60%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'dialog-in': {
          from: { opacity: '0', transform: 'translateY(18px) scale(0.985)' },
          to: { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'backdrop-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'pulse-dot': {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 0 0 rgba(0, 212, 255, 0.35)' },
          '50%': { opacity: '0.65', boxShadow: '0 0 0 7px rgba(0, 212, 255, 0)' },
        },
        'sound-bar': {
          '0%, 100%': { transform: 'scaleY(0.35)' },
          '50%': { transform: 'scaleY(1)' },
        },
      },
    },
  },
  plugins: [],
}
