import { useSyncExternalStore } from 'react';
import theme from '../../content/theme.json' with { type: 'json' };

/**
 * Light and dark themes. The colours are in content/theme.json; a script in
 * the page's <head> (vite.config.ts) picks the theme before the first paint.
 * Here the site reads it, switches it and remembers the visitor's choice.
 */
export type ThemeName = 'dark' | 'light';

const KEY = 'svr-theme';
export const themeSettings = theme;
export const palettes = theme.palettes as Record<ThemeName, Record<string, string>>;

export function currentTheme(): ThemeName {
  if (typeof document === 'undefined') return theme.default === 'light' ? 'light' : 'dark';
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

export function setTheme(next: ThemeName, remember = true): void {
  const root = document.documentElement;
  root.dataset.theme = next;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', palettes[next].paper ?? '');
  if (!remember) return;
  try {
    localStorage.setItem(KEY, next);
  } catch {
    // Private browsing: the choice lasts for this visit only.
  }
}

/** With "default": "system" and no saved choice, the site follows the device as it changes. */
if (typeof window !== 'undefined' && theme.default === 'system') {
  window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (event) => {
    let saved: string | null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {
      saved = null;
    }
    if (!saved) setTheme(event.matches ? 'light' : 'dark', false);
  });
}

function subscribe(onChange: () => void): () => void {
  const watcher = new MutationObserver(onChange);
  watcher.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => watcher.disconnect();
}

export function useTheme(): ThemeName {
  return useSyncExternalStore(subscribe, currentTheme, currentTheme);
}
