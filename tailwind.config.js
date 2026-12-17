/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  // The site ships its own reset in styles/base.css; Tailwind only adds
  // utilities, so the shadcn-style components in components/ui work
  // without restyling anything else.
  corePlugins: { preflight: false },
  theme: {
    extend: {
      // shadcn semantic names, mapped onto the site's design tokens.
      colors: {
        background: 'var(--ink-100)',
        foreground: 'var(--text-100)',
        primary: { DEFAULT: 'var(--accent)', foreground: 'var(--ink-100)' },
        muted: { DEFAULT: 'var(--ink-300)', foreground: 'var(--text-300)' },
      },
      fontFamily: {
        display: 'var(--font-display)',
        mono: 'var(--font-mono)',
      },
    },
  },
  plugins: [],
};
