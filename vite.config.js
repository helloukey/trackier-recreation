import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { imagetools } from 'vite-imagetools';

// research R1/R2/R5: React 19 + Tailwind v4 (@theme tokens) + build-time responsive images.
export default defineConfig({
  plugins: [react(), tailwindcss(), imagetools()],
  server: { port: 5173 },
  preview: { port: 4173 },
  // Never inline images as base64: ~90 small logos/badges were being embedded in the main JS chunk (345 KB gzip).
  // As files they load lazily and cache independently (vercel-react-best-practices: bundle size; FR-042/SC-007).
  build: { assetsInlineLimit: 0 },
});
