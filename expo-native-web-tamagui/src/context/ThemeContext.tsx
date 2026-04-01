'use client';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { createContext, ReactNode, useContext, useState } from 'react';

type Theme = 'light' | 'dark';
type ThemeMode = Theme | 'system';

interface ThemeContextType {
  /** Resolved theme that the UI should use. */
  theme: Theme;
  /** User-selected mode (defaults to `system`). */
  mode: ThemeMode;
  toggleTheme: () => void;
  setMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemTheme = (useColorScheme() ?? 'light') as Theme;
  const [mode, setMode] = useState<ThemeMode>('system');

  const theme: Theme = mode === 'system' ? systemTheme : mode;

  const toggleTheme = () => {
    setMode((prev) => {
      const current = prev === 'system' ? systemTheme : prev;
      return current === 'light' ? 'dark' : 'light';
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, mode, toggleTheme, setMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
