import React from "react"
import {
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native"

type ThemePreference = "system" | "light" | "dark"

type ThemeColors = {
  background: string
  surface: string
  text: string
  muted: string
  border: string
  primary: string
  primaryText: string
}

const THEME_PREFERENCE_KEY = "native-web-starter:theme-preference"

const THEMES: Record<"light" | "dark", ThemeColors> = {
  light: {
    background: "#f8fafc",
    surface: "#ffffff",
    text: "#0f172a",
    muted: "#475569",
    border: "#e2e8f0",
    primary: "#0ea5e9",
    primaryText: "#ffffff",
  },
  dark: {
    background: "#0b1220",
    surface: "#111827",
    text: "#f8fafc",
    muted: "#cbd5e1",
    border: "#334155",
    primary: "#38bdf8",
    primaryText: "#0b1220",
  },
}

function readThemePreferenceFromWebStorage(): ThemePreference | null {
  if (Platform.OS !== "web") return null

  try {
    const storage = (globalThis as any)?.localStorage as
      | {
          getItem: (key: string) => string | null
        }
      | undefined

    const raw = storage?.getItem(THEME_PREFERENCE_KEY)

    if (raw === "system" || raw === "light" || raw === "dark") return raw
  } catch {
    // Ignore storage errors (private mode, blocked storage, etc).
  }

  return null
}

function writeThemePreferenceToWebStorage(preference: ThemePreference) {
  if (Platform.OS !== "web") return

  try {
    const storage = (globalThis as any)?.localStorage as
      | {
          setItem: (key: string, value: string) => void
        }
      | undefined

    storage?.setItem(THEME_PREFERENCE_KEY, preference)
  } catch {
    // Ignore storage errors (private mode, blocked storage, etc).
  }
}

function applyWebColorScheme(resolvedScheme: "light" | "dark", background: string) {
  if (Platform.OS !== "web") return

  try {
    const doc = (globalThis as any)?.document as
      | {
          body?: { style?: { backgroundColor?: string } }
          documentElement?: { style?: { colorScheme?: string } }
        }
      | undefined

    if (doc?.documentElement?.style) doc.documentElement.style.colorScheme = resolvedScheme
    if (doc?.body?.style) doc.body.style.backgroundColor = background
  } catch {
    // Ignore DOM access errors.
  }
}

function ThemeButton({
  label,
  selected,
  colors,
  onPress,
}: {
  label: string
  selected: boolean
  colors: ThemeColors
  onPress: () => void
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: selected ? colors.primary : colors.surface,
          borderColor: selected ? colors.primary : colors.border,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      <Text style={[styles.buttonText, { color: selected ? colors.primaryText : colors.text }]}>
        {label}
      </Text>
    </Pressable>
  )
}

export default function App() {
  const systemScheme = (useColorScheme() ?? "light") === "dark" ? "dark" : "light"

  const [themePreference, setThemePreference] = React.useState<ThemePreference>(() => {
    return readThemePreferenceFromWebStorage() ?? "system"
  })

  const resolvedScheme = themePreference === "system" ? systemScheme : themePreference
  const colors = THEMES[resolvedScheme]

  React.useEffect(() => {
    applyWebColorScheme(resolvedScheme, colors.background)
  }, [resolvedScheme, colors.background])

  const updateThemePreference = React.useCallback((preference: ThemePreference) => {
    setThemePreference(preference)
    writeThemePreferenceToWebStorage(preference)
  }, [])

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={resolvedScheme === "dark" ? "light-content" : "dark-content"} />

      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>Native Web Starter</Text>
        <Text style={[styles.subtitle, { color: colors.muted }]}>
          React Native + React Native Web starter template (iOS, Android, and Web).
        </Text>

        <View style={[styles.panel, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.panelTitle, { color: colors.text }]}>Theme</Text>
          <Text style={[styles.panelSubtitle, { color: colors.muted }]}>
            Default is <Text style={[styles.inlineStrong, { color: colors.text }]}>System</Text>. You
            can override it any time:
          </Text>

          <View style={styles.buttonRow}>
            <ThemeButton
              label="System"
              selected={themePreference === "system"}
              colors={colors}
              onPress={() => updateThemePreference("system")}
            />
            <ThemeButton
              label="Light"
              selected={themePreference === "light"}
              colors={colors}
              onPress={() => updateThemePreference("light")}
            />
            <ThemeButton
              label="Dark"
              selected={themePreference === "dark"}
              colors={colors}
              onPress={() => updateThemePreference("dark")}
            />
          </View>

          <Text style={[styles.meta, { color: colors.muted }]}>
            System: {systemScheme} • Preference: {themePreference} • Active: {resolvedScheme}
          </Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    width: "100%",
    maxWidth: 560,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    letterSpacing: -0.2,
    textAlign: "center",
  },
  subtitle: {
    marginTop: 10,
    fontSize: 16,
    lineHeight: 22,
    textAlign: "center",
  },
  panel: {
    marginTop: 28,
    padding: 18,
    borderRadius: 16,
    borderWidth: 1,
  },
  panelTitle: {
    fontSize: 18,
    fontWeight: "800",
    textAlign: "center",
  },
  panelSubtitle: {
    marginTop: 10,
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
  },
  inlineStrong: {
    fontWeight: "800",
  },
  buttonRow: {
    marginTop: 16,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  button: {
    margin: 6,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1,
    minWidth: 120,
    alignItems: "center",
    ...(Platform.OS === "web" ? { cursor: "pointer" as const } : {}),
  },
  buttonText: {
    fontSize: 14,
    fontWeight: "700",
  },
  meta: {
    marginTop: 14,
    fontSize: 12,
    textAlign: "center",
  },
})
