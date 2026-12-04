/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // ---- Metro Dental design tokens (same values as the Metro website) ----
        background: '#ffffff',
        foreground: '#1a2634',
        card: { DEFAULT: '#ffffff', foreground: '#1a2634' },
        primary: { DEFAULT: '#0a7ea4', foreground: '#ffffff' },
        secondary: { DEFAULT: '#f0f7fa', foreground: '#1a2634' },
        muted: { DEFAULT: '#f8fafc', foreground: '#5a6a7a' },
        accent: { DEFAULT: '#0a7ea4', foreground: '#ffffff' },
        border: '#d9e8ee',
        input: '#d9e8ee',
        ring: '#0a7ea4',

        // ---- Aliases used by the shop / cart / checkout / admin screens ----
        // (re-pointed to the Metro palette so those screens match the new look)
        brand: {
          50: '#f0f7fa',
          100: '#d9eef5',
          200: '#b3dceb',
          300: '#7fc3da',
          400: '#3fa3c4',
          500: '#1c8fb5',
          600: '#0a7ea4',
          700: '#085f7a',
          800: '#074d63',
          900: '#063a4b',
        },
        ink: {
          900: '#1a2634',
          700: '#3a4a5a',
          500: '#5a6a7a',
          300: '#a5b3bf',
        },
        sand: {
          50: '#ffffff',
          100: '#f0f7fa',
          200: '#d9e8ee',
        },
        coral: {
          400: '#f08a6b',
          500: '#e8704d',
          600: '#d25a38',
        },
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      // Metro look = sharp corners everywhere (rounded-full stays for avatars / badges)
      borderRadius: {
        none: '0px',
        sm: '0px',
        DEFAULT: '0px',
        md: '0px',
        lg: '0px',
        xl: '0px',
        '2xl': '0px',
        '3xl': '0px',
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(26, 38, 52, 0.18)',
        card: '0 1px 2px rgba(26,38,52,.05), 0 8px 24px -12px rgba(26,38,52,.15)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: 0, transform: 'translateY(12px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        scrollPulse: {
          '0%, 100%': { transform: 'translateY(-100%)' },
          '50%': { transform: 'translateY(100%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up .5s ease-out both',
        'scroll-pulse': 'scrollPulse 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
