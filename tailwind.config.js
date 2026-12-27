/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#03050a',
        obsidian: '#060a14',
        navy: '#0a1122',
        surface: '#0d162b',
        cyan: {
          glow: '#00f0ff',
          soft: '#38bdf8',
        },
        electric: {
          blue: '#3b82f6',
          indigo: '#6366f1',
          violet: '#8b5cf6',
        },
        plasma: '#a855f7',
        hologram: '#e2f1ff',
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Syne"', 'system-ui', 'sans-serif'],
        heading: ['"Syne"', '"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        cyan: '0 0 30px -5px rgba(0, 240, 255, 0.35)',
        violet: '0 0 35px -5px rgba(139, 92, 246, 0.35)',
        glass: 'inset 0 1px 0 0 rgba(255, 255, 255, 0.08), 0 20px 50px rgba(0, 0, 0, 0.5)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 24s linear infinite',
        'scanline': 'scanline 8s linear infinite',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
      },
    },
  },
  plugins: [],
};
