import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      // WHY: CSS variables are the source of truth for theming (4 palettes).
      // Tailwind utilities reference them so switching palette via data-attribute
      // cascades everywhere without rebuilding.
      colors: {
        bg: 'var(--bg)',
        'bg-raised': 'var(--bg-raised)',
        'bg-sunken': 'var(--bg-sunken)',
        'bg-hover': 'var(--bg-hover)',
        ink: 'var(--ink)',
        'ink-2': 'var(--ink-2)',
        'ink-3': 'var(--ink-3)',
        'ink-4': 'var(--ink-4)',
        line: 'var(--line)',
        'line-2': 'var(--line-2)',
        accent: 'var(--accent)',
        'accent-soft': 'var(--accent-soft)',
        'accent-ink': 'var(--accent-ink)',
        success: 'var(--success)',
        'success-soft': 'var(--success-soft)',
        warning: 'var(--warning)',
        'warning-soft': 'var(--warning-soft)',
        danger: 'var(--danger)',
        'danger-soft': 'var(--danger-soft)',
        info: 'var(--info)',
        'info-soft': 'var(--info-soft)',
      },
      fontFamily: {
        ui: ['Calibri', 'Carlito', 'Segoe UI', 'sans-serif'],
        display: ['Calibri', 'Carlito', 'Segoe UI', 'sans-serif'],
        mono: ['Consolas', 'Cascadia Code', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        xs:   ['0.8125rem',  { lineHeight: '1.4' }],
        sm:   ['0.9375rem',  { lineHeight: '1.5' }],
        base: ['1rem',       { lineHeight: '1.55' }],
        lg:   ['1.125rem',   { lineHeight: '1.5' }],
        xl:   ['1.25rem',    { lineHeight: '1.4' }],
        '2xl':['1.5rem',     { lineHeight: '1.3' }],
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        DEFAULT: 'var(--radius)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
      },
      boxShadow: {
        sm: 'var(--shadow-sm)',
        DEFAULT: 'var(--shadow)',
        lg: 'var(--shadow-lg)',
      },
    },
  },
  plugins: [],
}

export default config
