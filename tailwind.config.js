/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        blueprint: {
          bg: '#0A0A0B',
          surface: '#111215',
          panel: 'rgba(17, 18, 21, 0.84)',
          ink: '#F5F5F7',
          muted: '#9CA3AF',
          cyan: '#00D4FF',
          amber: '#FFB020',
          green: '#10B981',
          border: 'rgba(255, 255, 255, 0.12)',
        },
      },
    },
  },
  plugins: [],
};
