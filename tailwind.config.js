/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: '#F9F7F2',       // Papel Marfil principal
        surface: '#FFFFFF',     // Blanco Editorial
        'surface-border': '#E6E1D6', // Borde sutil libro
        'surface-muted': '#F4EFE6',  // Tono sepia tenue para fondos secundarios
        ink: {
          DEFAULT: '#2D3748',   // Gris Tinta texto principal
          light: '#4A5568',     // Subtítulos
          muted: '#718096',     // Metadatos y notas menores
        },
        primary: {
          DEFAULT: '#1A365D',   // Azul Marino Institucional
          dark: '#0F233D',
          light: '#2B4C7E',
          soft: '#EBF1F7',      // Tint suave para badges y selección
        },
        forest: {
          DEFAULT: '#276749',   // Verde Bosque Financiero (Acento positivo)
          dark: '#1C4A34',
          light: '#2F855A',
          soft: '#EAF5EE',      // Tint suave para aprobados / progreso
        },
        terracotta: {
          DEFAULT: '#C05621',   // Terracota alerta legal DGI/MITRAB
          dark: '#9C4215',
          light: '#DD6B20',
          soft: '#FEEBC8',      // Tint suave advertencias
        },
        gold: {
          DEFAULT: '#D69E2E',
          soft: '#FEFCBF',
        },
        amber: {
          DEFAULT: '#B7791F',   // Dorado/ámbar institucional (Fiscal y Aduanas)
          dark: '#8F5A13',
          soft: '#FDF3E2',
        },
        slate: {
          DEFAULT: '#2B6CB0',   // Azul pizarra (Evaluación de Proyectos)
          dark: '#1E4E7A',
          soft: '#EAF0F8',
        },
        purple: {
          DEFAULT: '#553C9A',   // Púrpura oscuro (Costos y Depreciación)
          dark: '#3E2E73',
          soft: '#F3EEF8',
        },
      },
      fontFamily: {
        serif: ['Lora', 'Merriweather', 'Georgia', 'serif'],
        sans: ['"Source Sans 3"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'book': '0 4px 20px -2px rgba(26, 54, 93, 0.06), 0 2px 6px -1px rgba(0, 0, 0, 0.04)',
        'book-hover': '0 8px 26px -2px rgba(26, 54, 93, 0.10), 0 3px 8px -1px rgba(0, 0, 0, 0.06)',
      }
    },
  },
  plugins: [],
}
