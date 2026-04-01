import { useThemeModeOptional } from '@/hooks/use-theme-mode';
import { useSystemColorScheme } from '@/hooks/use-system-color-scheme';

/**
 * Returns the app's resolved color scheme.
 * - Defaults to the system theme.
 * - If a user override is set, returns the override.
 */
export function useColorScheme() {
  const systemScheme = useSystemColorScheme();
  const themeMode = useThemeModeOptional();

  return themeMode?.mode ?? systemScheme;
}
