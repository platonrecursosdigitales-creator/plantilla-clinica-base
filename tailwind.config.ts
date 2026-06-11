/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        smile: {
          primary: 'var(--smile-primary)',
          'deep-blue': 'var(--smile-deep-blue)',
          'dark-blue': 'var(--smile-dark-blue)',
          cyan: 'var(--smile-cyan)',
          white: 'var(--smile-white)',
          'light-blue': 'var(--smile-light-blue)',
          'medium-blue': 'var(--smile-medium-blue)',
          pink: 'var(--smile-pink)',
          red: 'var(--smile-red)',
        },
      },
      fontFamily: {
        sans: ['var(--smile-font)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-heading)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        card: 'var(--radius-card)',
        pill: 'var(--radius-pill)',
      },
      boxShadow: {
        soft: 'var(--shadow-soft)',
        card: 'var(--shadow-card)',
      },
      transitionDuration: {
        fast:   'var(--duration-fast)',
        normal: 'var(--duration-normal)',
        slow:   'var(--duration-slow)',
      },
    },
  },
  plugins: [],
}
