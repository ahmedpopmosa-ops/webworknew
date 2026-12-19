import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    // Public source maps: Lighthouse flags large bundles without them, and they help debug production errors.
    build: { sourcemap: true,
      // dist/.vite/manifest.json: lets the server add <link rel="modulepreload"> for each page's chunk.
      manifest: true,
      // Keep images as files (cacheable, lazy-loadable) instead of base64 inside the JavaScript.
      assetsInlineLimit: 1024,
      rollupOptions: {
        output: {
          // One chunk for the icons the pages use, instead of one tiny file per icon.
          manualChunks: (id: string) => (id.includes('node_modules/lucide-react') ? 'icons' : undefined),
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
