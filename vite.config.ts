import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/** "/" at the root of a domain, "/SplendidValleyRetreat/" on a GitHub Pages project site. */
function normaliseBase(value: string | undefined): string {
  const trimmed = (value ?? '').trim().replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}/` : '/';
}

/**
 * Preloads the two font files the first screens paint with: Geologica for all
 * text, Cormorant for the food package. Neither then arrives late and reflows
 * the words already on screen.
 */
function preloadDisplayFont(base: string): Plugin {
  return {
    name: 'svr:preload-font',
    transformIndexHtml(html, ctx) {
      if (!ctx.bundle) return html;
      const fonts = Object.keys(ctx.bundle).filter((file) => /(geologica-latin-shrp|cormorant-latin-wght)-normal.*\.woff2$/.test(file));
      return {
        html,
        tags: fonts.map((font) => ({
          tag: 'link',
          attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `${base}${font}`, crossorigin: '' },
          injectTo: 'head' as const,
        })),
      };
    },
  };
}

export default defineConfig(({ mode }) => {
  // VITE_BASE_PATH comes from the shell (the deploy workflow sets it) or from an .env file.
  const env = loadEnv(mode, fileURLToPath(new URL('.', import.meta.url)), 'VITE_');
  const base = normaliseBase(env.VITE_BASE_PATH);

  return {
    base,
    plugins: [react(), tailwindcss(), preloadDisplayFont(base)],
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    build: {
      target: 'es2022',
      cssCodeSplit: true,
      sourcemap: false,
    },
  };
});
