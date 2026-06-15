/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        term: {
          bg: '#0C0C0C', panel: '#111111', search: '#151515',
          text: '#CCCCCC', sub: '#808080', muted: '#666666',
          accent: '#3A96DD', selbg: '#264F78', sel: '#FFFFFF',
          success: '#13A10E', warning: '#F9F1A5', error: '#E74856',
          border: '#303030', subborder: '#202020',
        },
      },
      fontFamily: {
        mono: ['"Cascadia Mono"', 'Consolas', '"JetBrains Mono"', '"D2Coding"', '"Pretendard Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
