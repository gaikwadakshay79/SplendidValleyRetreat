import { createHash } from 'node:crypto';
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
  footerInLightTheme?: 'dark' | 'light';
  lightEdges?: number;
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
        `:root[data-theme="dark"], :root[data-theme="light"] .card-print__head{color-scheme:dark;${declarations(dark)}}` +
        `:root[data-theme="light"]{color-scheme:light;${declarations(light)}}` +
        // The light theme keeps a deep green footer, so long pages end on solid ground.
        (theme.footerInLightTheme === 'dark'
          ? `:root[data-theme="light"] .site-footer{color-scheme:dark;${declarations(dark)};background:var(--color-paper);color:var(--color-ink-2)}`
          : '') +
        // On wide screens the cream beyond the content fades to a faint forest green, so the sides are not bare.
        (theme.lightEdges
          ? `@media (min-width:1500px){:root[data-theme="light"] body{background:linear-gradient(90deg,color-mix(in oklab,${dark.paper} ${theme.lightEdges * 100}%,${light.paper}),${light.paper} 18%,${light.paper} 82%,color-mix(in oklab,${dark.paper} ${theme.lightEdges * 100}%,${light.paper})) fixed,${light.paper}}}`
          : '');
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

/** The origin of an address, or nothing when it is empty or relative. */
function originOf(address: string | undefined): string | null {
  try {
    return address ? new URL(address).origin : null;
  } catch {
    return null;
  }
}

/**
 * A Content Security Policy for the built pages. GitHub Pages cannot send
 * headers, so it goes in a meta tag. Scripts run only from the site itself plus
 * the inline scripts of the page, each allowed by its hash. The booking form
 * also sends a copy to the booking desk (DESK in src/lib/booking.ts), so its
 * origin must stay in connect-src. Styles stay 'unsafe-inline'
 * because Ant Design and the motion library write style attributes at runtime.
 */
function contentSecurityPolicy(env: Record<string, string>): Plugin {
  return {
    name: 'svr:csp',
    apply: 'build',
    enforce: 'post',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        const hashes = [...html.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*type="application\/ld\+json")[^>]*>([\s\S]*?)<\/script>/g)].map(
          ([, body]) => `'sha256-${createHash('sha256').update(body).digest('base64')}'`,
        );
        const connect = ["'self'", 'https://svr.agbuilds.online', originOf(env.VITE_API_BASE_URL)];
        const policy = [
          "default-src 'self'",
          `script-src 'self' ${hashes.join(' ')}`.trim(),
          "style-src 'self' 'unsafe-inline'",
          "img-src 'self' data: blob:",
          "font-src 'self'",
          `connect-src ${[...new Set(connect.filter(Boolean))].join(' ')}`,
          "worker-src 'self' blob:",
          "object-src 'none'",
          "base-uri 'self'",
          "form-action 'self'",
          'upgrade-insecure-requests',
        ].join('; ');
        return {
          html,
          tags: [
            { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: policy }, injectTo: 'head-prepend' },
            { tag: 'meta', attrs: { name: 'referrer', content: 'strict-origin-when-cross-origin' }, injectTo: 'head-prepend' },
          ],
        };
      },
    },
  };
}

export default defineConfig(({ mode }) => {
  // VITE_BASE_PATH comes from the shell (the deploy workflow sets it) or from an .env file.
  const env = loadEnv(mode, fileURLToPath(new URL('.', import.meta.url)), 'VITE_');
  const base = normaliseBase(env.VITE_BASE_PATH);

  return {
    base,
    plugins: [react(), tailwindcss(), preloadDisplayFont(base), themeFromContent(), contentSecurityPolicy(env)],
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
