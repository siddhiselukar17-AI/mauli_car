import type { Config } from 'tailwindcss';
export default { content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'], theme: { extend: { colors: { ink: '#182027', rust: '#c45a33', sand: '#f4f1ec', moss: '#52685b' }, fontFamily: { sans: ['var(--font-inter)', 'sans-serif'], display: ['var(--font-space)', 'sans-serif'] } } }, plugins: [] } satisfies Config;
