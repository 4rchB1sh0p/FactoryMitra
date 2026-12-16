'use client';
import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
export default function ThemeToggle() {
  const [theme, setTheme] = useState('day');
  useEffect(() => {
    const saved = localStorage.getItem('factorymitra-theme');
    const next = saved === 'night' ? 'night' : 'day';
    setTheme(next);
    document.documentElement.dataset.theme = next;
  }, []);
  function toggle() {
    const next = theme === 'day' ? 'night' : 'day';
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
      title="Toggle color mode"
    >
      {theme === 'day' ? <Moon size={19} /> : <Sun size={19} />}
    </button>
  );
}
