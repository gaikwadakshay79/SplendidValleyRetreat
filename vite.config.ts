import { readFileSync } from 'node:fs';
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

interface ThemeFile {
  default: 'dark' | 'light' | 'system';
  palettes: Record<'dark' | 'light', Record<string, string>>;
  brand: Record<string, string>;
}

/** Colour tokens of content/theme.json as CSS custom properties. Points use --point-*, the rest --color-*. */
const declarations = (palette: Record<string, string>) =>
  Object.entries(palette)
    .map(([name, value]) => `--${name.startsWith('point-') ? name : `color-${name}`}:${value}`)
    .join(';');

/**
 * Puts the colours of content/theme.json into every page, and a tiny script
 * that picks the theme before the first paint (the visitor's saved choice,
 * else the default), so the page never flashes the wrong colours.
 */
function themeFromContent(): Plugin {
  const file = fileURLToPath(new URL('./content/theme.json', import.meta.url));
  return {
    name: 'svr:theme',
    configureServer(server) {
      server.watcher.add(file);
      server.watcher.on('change', (changed) => {
        if (changed === file) server.ws.send({ type: 'full-reload' });
      });
    },
    transformIndexHtml(html) {
      const theme = JSON.parse(readFileSync(file, 'utf8')) as ThemeFile;
      const { dark, light } = theme.palettes;
      const css =
        `:root{${declarations(theme.brand)}}` +
        `:root[data-theme="dark"]{color-scheme:dark;${declarations(dark)}}` +
        `:root[data-theme="light"]{color-scheme:light;${declarations(light)}}`;
      const colours = JSON.stringify({ dark: dark.paper, light: light.paper });
      const pick =
        `(function(){var d=document.documentElement,t;d.classList.add('js');` +
        `try{t=localStorage.getItem('svr-theme')}catch(e){}` +
        `if(t!=='dark'&&t!=='light'){t=${JSON.stringify(theme.default)};` +
        `if(t==='system')t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}` +
        `d.dataset.theme=t;var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=${colours}[t]})()`;
      return {
        html: html
          .replace(/<meta name="color-scheme" content="[^"]*" \/>/, '<meta name="color-scheme" content="dark light" />')
          .replace(/<meta name="theme-color" content="[^"]*" \/>/, `<meta name="theme-color" content="${theme.default === 'light' ? light.paper : dark.paper}" />`),
        tags: [
          { tag: 'style', attrs: { id: 'svr-theme' }, children: css, injectTo: 'head' },
          { tag: 'script', children: pick, injectTo: 'head' },
        ],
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
    plugins: [react(), tailwindcss(), preloadDisplayFont(base), themeFromContent()],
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
