import { useEffect } from 'react';

const THEME_KEY = 'issueflow.theme';

export function useTheme() {
  useEffect(() => {
    const saved = localStorage.getItem(THEME_KEY) ?? 'dark';
    document.documentElement.dataset.theme = saved;
  }, []);
}

export function toggleTheme() {
  const current = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
  const next = current === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  localStorage.setItem(THEME_KEY, next);
}
