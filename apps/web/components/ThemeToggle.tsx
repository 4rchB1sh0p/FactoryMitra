'use client';
import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

type Theme = 'day' | 'night';

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('day');
  // The inline script in layout.tsx has already applied the saved or system theme.
  useEffect(() => setTheme(document.documentElement.dataset.theme === 'night' ? 'night' : 'day'), []);
  function toggle() {
    const next: Theme = theme === 'day' ? 'night' : 'day';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem('factorymitra-theme', next);
  }
  return (
    <button
      className="icon-button"
      onClick={toggle}
      type="button"
      aria-label={theme === 'day' ? 'Switch to night mode' : 'Switch to day mode'}
      title={theme === 'day' ? 'Night mode' : 'Day mode'}
    >
      {theme === 'day' ? <Moon size={19} /> : <Sun size={19} />}
    </button>
  );
}
