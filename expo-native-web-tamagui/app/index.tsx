import { useTheme } from '@/src/context/ThemeContext';
import { Button, Text, YStack } from 'tamagui';

export default function Home() {
  const { theme, mode, setMode, toggleTheme } = useTheme();

  return (
    <YStack
      flex={1}
      justifyContent="center"
      alignItems="center"
      gap="$4"
      backgroundColor="$background"
      padding="$4"
    >
      <Text fontSize="$8" fontWeight="800" color="$color">
        Expo Router + Tamagui works
      </Text>

      <Text color="$color" opacity={0.7}>
        Theme: {theme} ({mode})
      </Text>

      <YStack gap="$3" width="100%" maxWidth={360}>
        <Button disabled={mode === 'system'} onPress={() => setMode('system')}>
          Follow system
        </Button>

        <Button onPress={toggleTheme}>
          {mode === 'system' ? 'Override' : 'Toggle'} to {theme === 'light' ? 'dark' : 'light'}
        </Button>
      </YStack>
    </YStack>
  );
}
