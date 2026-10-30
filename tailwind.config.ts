import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    container: { center: true, padding: { DEFAULT: '1rem', sm: '1.5rem', lg: '2rem' }, screens: { '2xl': '1280px' } },
    extend: {
      colors: {
        rifat: {
          dark: '#070707',
          darker: '#050B14',
          card: '#0A121E',
          surface: '#0E1828',
          red: '#FAAC01',
          crimson: '#D97706',
          pink: '#FBBF24',
          coral: '#F59E0B',
          accent: '#FCD34D',
          rose: '#FDE68A',
          gold: '#FAAC01',
          navy: '#0A1C30',
        },
        ink: {
          50: '#F6F7F9', 100: '#ECEEF2', 200: '#D5DAE3', 300: '#B0B9C8', 400: '#8592A8',
          500: '#64718A', 600: '#4D5970', 700: '#3D475B', 800: '#232B3B', 900: '#131A28', 950: '#0B111C',
        },
        brand: {
          50: '#FFFBEB', 100: '#FEF3C7', 200: '#FDE68A', 300: '#FCD34D', 400: '#FBBF24',
          500: '#FAAC01', 600: '#D97706', 700: '#B45309', 800: '#92400E', 900: '#78350F', 950: '#451A03',
          navy: '#0A1C30',
          amber: '#FAAC01',
          gold: '#FAAC01',
        },
        seal: {
          50: '#FFF9EB', 100: '#FFF0C6', 200: '#FFE089', 300: '#FFCB4B', 400: '#FFB521',
          500: '#F59308', 600: '#D96D03', 700: '#B44B07', 800: '#923A0C', 900: '#78300D',
        },
        success: { 50: '#ECFDF3', 100: '#D1FADF', 600: '#079455', 700: '#067647' },
        warning: { 50: '#FFFAEB', 100: '#FEF0C7', 600: '#DC6803', 700: '#B54708' },
        danger:  { 50: '#FEF3F2', 100: '#FEE4E2', 600: '#D92D20', 700: '#B42318' },
        info:    { 50: '#EFF8FF', 100: '#D1E9FF', 600: '#1570EF', 700: '#175CD3' },
      },
      fontFamily: {
        sans: ["'Noto Sans Bengali'", "'Poppins'", 'system-ui', '-apple-system', 'sans-serif'],
        bengali: ["'Noto Sans Bengali'", 'sans-serif'],
        english: ["'Poppins'", 'sans-serif'],
        poppins: ["'Poppins'", 'sans-serif'],
        hind: ["'Hind Siliguri'", "'Noto Sans Bengali'", 'sans-serif'],
        display: ["'Noto Sans Bengali'", "'Poppins'", 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1rem' }],
      },
      borderRadius: { 
        xl: '0.875rem', 
        '2xl': '1.125rem', 
        '3xl': '1.5rem',
        'site': '28px',
        'site-lg': '32px',
      },
      boxShadow: {
        xs: '0 1px 2px rgba(16,24,40,0.05)',
        card: '0 1px 2px rgba(16,24,40,0.04), 0 1px 3px rgba(16,24,40,0.06)',
        lift: '0 4px 8px -2px rgba(16,24,40,0.08), 0 2px 4px -2px rgba(16,24,40,0.04)',
        pop: '0 12px 24px -6px rgba(16,24,40,0.12), 0 4px 8px -4px rgba(16,24,40,0.05)',
        'rifat-glow': '0 0 50px -10px rgba(250,172,1,0.25)',
        'rifat-card': '0 40px 100px -40px rgba(0,0,0,0.9), inset 0 0 80px rgba(255,255,255,0.02)',
      },
      keyframes: {
        'fade-up': { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'scale-in': { from: { opacity: '0', transform: 'scale(0.97)' }, to: { opacity: '1', transform: 'scale(1)' } },
        shimmer: { '100%': { transform: 'translateX(100%)' } },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(calc(-100% - var(--gap, 1rem)))" },
        },
        "marquee-vertical": {
          from: { transform: "translateY(0)" },
          to: { transform: "translateY(calc(-100% - var(--gap, 1rem)))" },
        },
        "border-beam": {
          "100%": {
            "offset-distance": "100%",
          },
        },
        ripple: {
          "0%, 100%": {
            transform: "translate(-50%, -50%) scale(1)",
          },
          "50%": {
            transform: "translate(-50%, -50%) scale(0.9)",
          },
        },
        "shimmer-slide": {
          to: {
            transform: "translate(calc(100cqw - 100%), 0)",
          },
        },
        "spin-around": {
          "0%": {
            transform: "translateZ(0) rotate(0)",
          },
          "15%, 35%": {
            transform: "translateZ(0) rotate(90deg)",
          },
          "65%, 85%": {
            transform: "translateZ(0) rotate(270deg)",
          },
          "100%": {
            transform: "translateZ(0) rotate(360deg)",
          },
        },
        "shiny-text": {
          "0%, 90%, 100%": {
            "background-position": "calc(-100% - var(--shiny-width)) 0",
          },
          "30%, 60%": {
            "background-position": "calc(100% + var(--shiny-width)) 0",
          },
        },
        'support-pulse': {
          '0%': { boxShadow: 'inset 0 1px rgba(255,255,255,0.22), 0 14px 32px -10px rgba(250,172,1,0.55), 0 0 0 0 rgba(250,172,1,0.45)' },
          '70%': { boxShadow: 'inset 0 1px rgba(255,255,255,0.22), 0 14px 32px -10px rgba(250,172,1,0.55), 0 0 0 14px rgba(250,172,1,0)' },
          '100%': { boxShadow: 'inset 0 1px rgba(255,255,255,0.22), 0 14px 32px -10px rgba(250,172,1,0.55), 0 0 0 0 rgba(250,172,1,0)' },
        },
        'hero-mosaic-scroll': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.35s ease-out both',
        'fade-in': 'fade-in 0.2s ease-out both',
        'scale-in': 'scale-in 0.18s ease-out both',
        shimmer: 'shimmer 1.4s infinite',
        marquee: "marquee var(--duration, 30s) linear infinite",
        "marquee-vertical": "marquee-vertical var(--duration, 30s) linear infinite",
        "border-beam": "border-beam calc(var(--duration, 15)*1s) infinite linear",
        ripple: "ripple var(--duration,2s) ease calc(var(--i, 0)*.2s) infinite",
        "shimmer-slide": "shimmer-slide var(--speed) ease-in-out infinite alternate",
        "spin-around": "spin-around calc(var(--speed) * 2) infinite linear",
        "shiny-text": "shiny-text 8s infinite",
        'support-pulse': 'support-pulse 2.2s ease-out infinite',
        'hero-mosaic-scroll': 'hero-mosaic-scroll 20s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
