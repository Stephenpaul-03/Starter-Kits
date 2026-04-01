import React from 'react';

import { useSystemColorScheme } from '@/hooks/use-system-color-scheme';

export type ThemeMode = 'light' | 'dark';
export type ThemePreference = 'system' | ThemeMode;

type ThemeModeContextValue = {
  /** Resolved theme mode (system or overridden). */
  mode: ThemeMode;
  /** User preference (system, light, or dark). */
  preference: ThemePreference;
  /** True when using the system theme (no user override). */
  isFollowingSystem: boolean;
  /** Set preference (system, light, or dark). */
  setPreference: (preference: ThemePreference) => void;
  /** Override system theme with an explicit mode. */
  setMode: (mode: ThemeMode) => void;
  /** Toggle between light/dark and override system theme. */
  toggle: () => void;
  /** Clear override and follow the system theme again. */
  resetToSystem: () => void;
};

const ThemeModeContext = React.createContext<ThemeModeContextValue | null>(null);

export function ThemeModeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useSystemColorScheme();
  const systemMode: ThemeMode = systemScheme === 'dark' ? 'dark' : 'light';

  const [preference, setPreference] = React.useState<ThemePreference>('system');
  const mode = preference === 'system' ? systemMode : preference;

  const setMode = React.useCallback((nextMode: ThemeMode) => {
    setPreference(nextMode);
  }, []);

  const toggle = React.useCallback(() => {
    setPreference((currentPreference) => {
      const currentMode = currentPreference === 'system' ? systemMode : currentPreference;
      return currentMode === 'dark' ? 'light' : 'dark';
    });
  }, [systemMode]);

  const resetToSystem = React.useCallback(() => {
    setPreference('system');
  }, []);

  const value = React.useMemo(
    () => ({
      mode,
      preference,
      isFollowingSystem: preference === 'system',
      setPreference,
      setMode,
      toggle,
      resetToSystem,
    }),
    [mode, preference, resetToSystem, setMode, toggle]
  );

  return <ThemeModeContext.Provider value={value}>{children}</ThemeModeContext.Provider>;
}

export function useThemeModeOptional() {
  return React.useContext(ThemeModeContext);
}

export function useThemeMode() {
  const context = React.useContext(ThemeModeContext);
  if (!context) {
    throw new Error('useThemeMode must be used within ThemeModeProvider');
  }
  return context;
}
