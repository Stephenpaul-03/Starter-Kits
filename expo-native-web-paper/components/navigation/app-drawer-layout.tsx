import { Drawer } from 'expo-router/drawer';
import type { DrawerContentComponentProps } from '@react-navigation/drawer';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import React from 'react';
import { Platform, StyleSheet, View, useWindowDimensions } from 'react-native';
import { Avatar, Drawer as PaperDrawer, IconButton, Text, useTheme } from 'react-native-paper';

import { useThemeMode } from '@/hooks/use-theme-mode';

const drawerRoutes = [
  {
    name: 'index',
    label: 'Home',
    focusedIcon: 'home',
    unfocusedIcon: 'home-outline',
  },
  {
    name: 'explore',
    label: 'Explore',
    focusedIcon: 'compass',
    unfocusedIcon: 'compass-outline',
  },
] as const;

type AppDrawerContentProps = DrawerContentComponentProps & {
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
};

function AppDrawerContent(props: AppDrawerContentProps) {
  const theme = useTheme();
  const { isFollowingSystem, mode, resetToSystem, toggle } = useThemeMode();
  const activeRouteName = props.state.routes[props.state.index]?.name;
  const isCollapsed = props.isCollapsed ?? false;
  const showCollapseToggle = typeof props.onToggleCollapse === 'function';
  const isDark = mode === 'dark';

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={[
        styles.content,
        isCollapsed && styles.contentCollapsed,
        { backgroundColor: theme.colors.background },
      ]}>
      <View style={[styles.header, isCollapsed && styles.headerCollapsed]}>
        {showCollapseToggle ? (
          <IconButton
            icon="react"
            mode="contained-tonal"
            size={28}
            accessibilityLabel={isCollapsed ? 'Expand drawer' : 'Collapse drawer'}
            onPress={props.onToggleCollapse}
          />
        ) : (
          <Avatar.Icon size={44} icon="react" />
        )}
        {!isCollapsed ? (
          <View style={styles.headerText}>
            <Text variant="titleMedium">Codename Keystone</Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              Expo Router + Paper (MD3)
            </Text>
          </View>
        ) : null}
      </View>

      <PaperDrawer.Section showDivider={false}>
        {drawerRoutes.map((route) => {
          const isActive = activeRouteName === route.name;

          if (isCollapsed) {
            return (
              <PaperDrawer.CollapsedItem
                key={route.name}
                label={route.label}
                focusedIcon={route.focusedIcon}
                unfocusedIcon={route.unfocusedIcon}
                active={isActive}
                onPress={() => {
                  props.navigation.navigate(route.name as never);
                }}
              />
            );
          }

          return (
            <PaperDrawer.Item
              key={route.name}
              label={route.label}
              icon={isActive ? route.focusedIcon : route.unfocusedIcon}
              active={isActive}
              onPress={() => {
                props.navigation.navigate(route.name as never);
                props.navigation.closeDrawer();
              }}
            />
          );
        })}
      </PaperDrawer.Section>

      <View style={styles.footer}>
        <PaperDrawer.Section showDivider={false}>
          {isCollapsed ? (
            <>
              <PaperDrawer.CollapsedItem
                label="Theme"
                focusedIcon={isDark ? 'weather-night' : 'white-balance-sunny'}
                unfocusedIcon={isDark ? 'weather-night' : 'white-balance-sunny'}
                active={isDark}
                accessibilityLabel="Toggle theme"
                onPress={toggle}
              />
              {!isFollowingSystem ? (
                <PaperDrawer.CollapsedItem
                  label="System theme"
                  focusedIcon="theme-light-dark"
                  unfocusedIcon="theme-light-dark"
                  accessibilityLabel="Follow system theme"
                  onPress={resetToSystem}
                />
              ) : null}
            </>
          ) : (
            <>
              <PaperDrawer.Item
                label={`Theme: ${isDark ? 'Dark' : 'Light'}${isFollowingSystem ? ' (System)' : ''}`}
                icon={isDark ? 'weather-night' : 'white-balance-sunny'}
                onPress={toggle}
              />
              {!isFollowingSystem ? (
                <PaperDrawer.Item
                  label="Follow system theme"
                  icon="theme-light-dark"
                  onPress={resetToSystem}
                />
              ) : null}
            </>
          )}
        </PaperDrawer.Section>
      </View>
    </DrawerContentScrollView>
  );
}

export default function DrawerLayout() {
  const theme = useTheme();
  const { width } = useWindowDimensions();
  const isWeb = Platform.OS === 'web';
  const isPermanentDrawer = isWeb && width >= 768;

  const userToggledCollapsedRef = React.useRef(false);
  const [isCollapsed, setIsCollapsed] = React.useState(() => isPermanentDrawer);

  React.useEffect(() => {
    if (isPermanentDrawer && !userToggledCollapsedRef.current) {
      setIsCollapsed(true);
    }
  }, [isPermanentDrawer]);

  const onToggleCollapse = React.useCallback(() => {
    userToggledCollapsedRef.current = true;
    setIsCollapsed((value) => !value);
  }, []);

  return (
    <Drawer
      drawerContent={(props) => (
        <AppDrawerContent
          {...props}
          isCollapsed={isPermanentDrawer && isCollapsed}
          onToggleCollapse={isPermanentDrawer ? onToggleCollapse : undefined}
        />
      )}
      screenOptions={({ navigation }) => ({
        headerStyle: { backgroundColor: theme.colors.elevation.level2 },
        headerTintColor: theme.colors.onSurface,
        headerLeft: isPermanentDrawer
          ? () => null
          : () => (
              <IconButton
                icon="menu"
                size={24}
                accessibilityLabel="Open drawer"
                onPress={() => navigation.openDrawer()}
              />
            ),
        drawerType: isPermanentDrawer ? 'permanent' : 'front',
        swipeEnabled: !isPermanentDrawer,
        drawerStyle: {
          backgroundColor: theme.colors.background,
          width: isPermanentDrawer ? (isCollapsed ? 96 : 320) : undefined,
        },
      })}>
      <Drawer.Screen name="index" options={{ title: 'Home' }} />
      <Drawer.Screen name="explore" options={{ title: 'Explore' }} />
    </Drawer>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
  },
  contentCollapsed: {
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 18,
  },
  headerCollapsed: {
    paddingHorizontal: 8,
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
    gap: 2,
  },
  footer: {
    marginTop: 'auto',
    paddingBottom: 8,
  },
});
