'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const currentTheme = theme === 'system' ? systemTheme : theme;

  return (
    <button
      aria-label="Toggle theme"
      onClick={() => setTheme(currentTheme === 'dark' ? 'light' : 'dark')}
      className="
        relative h-9 w-9
        grid place-items-center
        rounded-full
        border border-zinc-800
        bg-zinc-900
        text-zinc-100
        transition
        hover:bg-zinc-800
      "
    >
      {currentTheme === 'dark' ? (
        <Moon className="h-4 w-4 transition-transform duration-300 rotate-0" />
      ) : (
        <Sun className="h-4 w-4 transition-transform duration-300 rotate-0" />
      )}
    </button>
  );
}


