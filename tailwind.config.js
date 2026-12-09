/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0F0F10',
        paper: '#FBFAF8',
        bone: '#F1EFEA',
        hairline: '#E3DFD8',
        text: '#16161A',
        muted: '#6B6B72',
        red: {
          DEFAULT: '#D3161C',
          hover: '#B51217',
        },
        gold: '#F5A623',
      },
      fontFamily: {
        head: ['"Archivo"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        input: '2px',
        btn: '6px',
        card: '10px',
      },
      maxWidth: {
        site: '1320px',
      },
    },
  },
  plugins: [],
};
