import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        or: '#C9A84C',
        'or-light': '#E8C97A',
        'or-dark': '#9E7A2E',
        // or lisible sur crème (4.7:1), pour les textes dorés des sections claires
        'or-ink': '#86661f',
        noir: '#1a1a1a',
        creme: '#F5F0E8',
        'creme-dark': '#E8DDD0',
      },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        cormorant: ['Cormorant Garamond', 'serif'],
      },
    },
  },
  plugins: [],
}

export default config
