/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg:        '#0B0F1A',
        surface:   '#111827',
        card:      '#1F2937',
        border:    '#1E2D3D',
        bull:      '#22C55E',
        bear:      '#EF4444',
        ai:        '#FACC15',
        info:      '#3B82F6',
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
