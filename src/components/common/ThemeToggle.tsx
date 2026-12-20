import { Moon, Sun } from 'lucide-react';
import { setTheme, themeSettings, useTheme } from '@/lib/theme';

/** Switches between the light and dark themes. Hidden when content/theme.json turns it off. */
export function ThemeToggle({ className = '' }: { className?: string }) {
  const theme = useTheme();
  if (!themeSettings.showToggle) return null;
  const next = theme === 'dark' ? 'light' : 'dark';

  return (
    <button
      type="button"
      className={`icon-btn theme-toggle ${className}`}
      aria-label={`Switch to the ${next} theme`}
      title={`Switch to the ${next} theme`}
      onClick={() => setTheme(next)}
    >
      {theme === 'dark' ? <Sun size={19} strokeWidth={1.5} aria-hidden="true" /> : <Moon size={19} strokeWidth={1.5} aria-hidden="true" />}
    </button>
  );
}
