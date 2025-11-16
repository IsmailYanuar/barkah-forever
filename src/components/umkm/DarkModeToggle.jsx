import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

const getInitialTheme = () => {
  const saved = localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const DarkModeToggle = () => {
  const [theme, setTheme] = useState(getInitialTheme);
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    localStorage.setItem('theme', theme);
    window.dispatchEvent(new CustomEvent('themechange', { detail: theme })); // opsional
  }, [theme]);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => {
      const saved = localStorage.getItem('theme');
      if (!saved) setTheme(e.matches ? 'dark' : 'light');
    };
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const isDark = theme === 'dark';
  const toggle = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <button
      onClick={toggle}
      aria-label="Toggle dark mode"
      className={`relative inline-flex items-center w-16 h-8 rounded-full p-1 transition-all shadow
                  ${isDark ? 'bg-gray-800' : 'bg-yellow-400'}`}
    >
      <span className={`flex-1 flex justify-center ${isDark ? 'text-gray-400' : 'text-white'}`}>
        <Sun size={16} />
      </span>
      <span className={`flex-1 flex justify-center ${isDark ? 'text-white' : 'text-yellow-700/70'}`}>
        <Moon size={16} />
      </span>
      <span
        className={`absolute w-7 h-7 rounded-full bg-white dark:bg-gray-900 transform transition-transform
                    ${isDark ? 'translate-x-8 shadow-[0_0_0_2px_rgba(0,0,0,0.15)]' : 'translate-x-1'}`}
      />
    </button>
  );
};

export default DarkModeToggle;
