import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        primary: {
          DEFAULT: '#5865F2',
          hover: '#4752C4',
        },
        secondary: {
          DEFAULT: '#2F3136',
          hover: '#36393F',
        },
        dark: {
          DEFAULT: '#202225',
          lighter: '#2F3136',
          lightest: '#36393F',
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#B9BBBE',
          muted: '#72767D',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}
export default config

