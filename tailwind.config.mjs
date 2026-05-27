/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'primary-deep': '#0B1437',
        'primary-base': '#1E2A5E',
        'accent-amber': '#F59E0B',
        'accent-glow': '#FBBF24',
        'neutral-cream': '#FAF7F2',
        'neutral-soft': '#E8E3D9',
        'text-primary': '#0B1437',
        'text-muted': '#5A6478',
        'text-inverse': '#FAF7F2',
        success: '#10B981',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Geist', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', '"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        '7xl': '1280px',
      },
      boxShadow: {
        soft: '0 4px 20px -4px rgba(11, 20, 55, 0.12)',
        'soft-lg': '0 12px 40px -8px rgba(11, 20, 55, 0.18)',
        amber: '0 8px 24px -4px rgba(245, 158, 11, 0.4)',
        'amber-lg': '0 16px 40px -8px rgba(245, 158, 11, 0.45)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-soft': {
          '0%, 92%, 100%': { transform: 'scale(1)' },
          '94%': { transform: 'scale(1.08)' },
          '96%': { transform: 'scale(0.98)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'mascot-jump': {
          '0%': { transform: 'translateY(0) scale(1, 1)' },
          '25%': { transform: 'translateY(-28px) scale(1.05, 0.95)' },
          '55%': { transform: 'translateY(0) scaleY(0.92) scaleX(1.08)' },
          '75%': { transform: 'translateY(-6px) scale(1)' },
          '100%': { transform: 'translateY(0) scale(1)' },
        },
        caret: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out forwards',
        'pulse-soft': 'pulse-soft 8s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        marquee: 'marquee 35s linear infinite',
        'mascot-jump': 'mascot-jump 0.7s cubic-bezier(.22,1,.36,1)',
        caret: 'caret 1s steps(2) infinite',
      },
      backgroundImage: {
        'noise': "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
      },
    },
  },
  plugins: [],
};
