import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  // Rutas relativas obligatorias para Capacitor Android WebView
  base: './',

  plugins: [react()],

  server: {
    host: true,
    port: 5173
  },

  build: {
    // ── Minificación con Terser segura para React & Capacitor ────────────────
    minify: 'terser',

    terserOptions: {
      compress: {
        // Eliminar consolas de depuración y debugger
        drop_console: true,
        drop_debugger: true,
        dead_code: true,
        evaluate: true,
        inline: 2,
        collapse_vars: true,
        reduce_vars: true,
        passes: 2,
        unused: true,
        sequences: true,
        booleans: true,
        loops: true,
        if_return: true,
        join_vars: true,
      },
      mangle: {
        // Renombrar identificadores de nivel superior
        toplevel: true,
      },
      output: {
        comments: false,
        ascii_only: true,
        beautify: false,
      },
      // Preservar nombres de funciones/clases para evitar problemas en runtime de React
      keep_classnames: false,
      keep_fnames: false,
    },

    // ── Opciones de Rollup / chunking ─────────────────────────────────────────
    rollupOptions: {
      output: {
        chunkFileNames:  'assets/[name]-[hash].js',
        entryFileNames:  'assets/[name]-[hash].js',
        assetFileNames:  'assets/[name]-[hash].[ext]',
      },
    },

    sourcemap: false,
    chunkSizeWarningLimit: 1500,
    emptyOutDir: true,
    target: ['es2020', 'chrome80'],
    cssMinify: true,
    reportCompressedSize: true,
  },

  // ── Alias de rutas ────────────────────────────────────────────────────────
  resolve: {
    alias: {
      '@': '/src',
      '@data': '/src/data',
      '@utils': '/src/utils',
      '@components': '/src/components',
      '@pages': '/src/pages',
    }
  },

  define: {
    '__DEV__': false,
  },
});
