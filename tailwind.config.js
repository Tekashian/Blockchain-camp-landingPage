/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Manrope"', 'sans-serif'],
      },
      colors: {
        midnight: '#06070f',
        aurora: '#00f5ff',
        neon: '#8c44ff',
        flame: '#ff7a29',
        slate: '#0f172a',
      },
      boxShadow: {
        glow: '0 0 120px rgba(140, 68, 255, 0.35)',
        soft: '0 40px 80px rgba(6, 7, 15, 0.6)',
      },
      backgroundImage: {
        grid: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.08) 1px, transparent 0)",
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseLine: {
          '0%': { transform: 'translateX(-100%)' },
          '60%, 100%': { transform: 'translateX(120%)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        pulseLine: 'pulseLine 8s linear infinite',
      },
    },
  },
  plugins: [],
}

