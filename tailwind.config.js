/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  // hover só onde existe mouse: no toque ele "gruda" depois do tap
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      transitionTimingFunction: { smooth: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      colors: {
        // Tinta: fundo quase preto com leve tom azul-violeta
        // Tinta: escala neutra para fundo claro com leve tom sálvia (950 = fundo, 900 = cards, 100 = títulos)
        ink: {
          950: '#f1f6ef',
          900: '#f7faf5',
          850: '#e1e9dc',
          800: '#cfd9c8',
          700: '#b8c6b0',
          600: '#8a9a82',
          400: '#55644e',
          300: '#374434',
          100: '#101a0e',
        },
        // Acento principal: verde-água (inspirado no casaco e na vegetação da foto)
        // (tons 300/400 são mais escuros para legibilidade sobre fundo claro; 500 é o preenchimento)
        accent: {
          200: '#c4f5e1',
          300: '#0f9e78',
          400: '#0a8a68',
          500: '#22d3a0',
          600: '#0a7a5a',
        },
        // Luz do sol: amarelo quente, em tom escuro para ler sobre fundo claro
        amber: { 300: '#a86f00', 400: '#c98a00' },
        // Azul céu: acento secundário (agentes / pesquisa)
        azure: {
          300: '#2f74c9',
          400: '#2a6fd0',
          500: '#5cb8ff',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        blink: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0' } },
        spinSlow: { to: { transform: 'rotate(360deg)' } },
        drift: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(90px, -60px) scale(1.12)' },
        },
        driftSlow: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(-80px, 70px) scale(0.92)' },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        'marquee-rev': 'marquee 46s linear infinite reverse',
        blink: 'blink 1s step-end infinite',
        'spin-slow': 'spinSlow 14s linear infinite',
        drift: 'drift 26s ease-in-out infinite',
        'drift-slow': 'driftSlow 34s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
