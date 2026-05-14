import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        dm: ['DM Sans', 'sans-serif'],
      },
      colors: {
        ivory: '#F5F0E8',
        'ivory-dark': '#EDE6D6',
        blanc: '#FEFCF8',
        terra: '#C4531A',
        coral: '#E07A52',
        ocre: '#C8941A',
        bordeaux: '#7A2430',
        ambre: '#D4A017',
        brun: '#3D2B1F',
        'brun-light': '#6B4A38',
        'gris-chaud': '#8A7A6E',
        cat: {
          identite: '#C4531A',
          web: '#C8941A',
          edition: '#7A2430',
          affiche: '#2B4A5E',
          logo: '#4A6741',
        },
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      transitionDuration: {
        '350': '350ms',
        '400': '400ms',
      },
    },
  },
  plugins: [],
}
export default config
