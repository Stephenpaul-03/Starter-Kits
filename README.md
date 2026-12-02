# Starter-Kits

A collection of ready-to-use starter kits for different kinds of projects. Each starter kit is organized into its own top-level folder so you can quickly pick what you need without extra clutter.

## Included Starter Kits

### Web

* **web-starter**
  React + Vite + TailwindCSS + Shadcn setup with dark mode preconfigured.
  Ideal for building modern web applications with minimal setup.

### React Native

* **native-web**
  
  * React Native setup that runs on Web (via webpack), Android, and iOS.
  * Suitable for projects that need a unified codebase without Expo.

* **expo-native-web-gluestack**
  
  * Expo-based React Native starter using Gluestack UI.
  * Supports Web, Android, and iOS with dark mode configured.

* **expo-native-web-paper**
  
  * Expo React Native starter using React Native Paper.
  * Cross-platform setup with built-in dark mode support.

* **[expo-native-web-paper-gallery](expo-native-web-paper-gallery/)**

  * Expo, React Native Paper, and React Native Web with adaptive navigation and a component gallery.
  * Supports Android, iOS, and web.

* **[expo-native-web-paper-electron](expo-native-web-paper-electron/)**

  * The React Native Paper gallery starter with an Electron desktop shell and installer tooling.

* **expo-native-web-tamagui**
  
  * Expo React Native starter using Tamagui.
  * Designed for performance and consistent styling across Web, Android, and iOS with dark mode enabled.

### Node Package

* **node-cli**
  
  * Minimal Node.js CLI starter with command-based routing.
  * Useful for quickly building command-line tools.

---

## Quick Start Guide

If you only need one starter kit, use **Git sparse checkout**:

```bash
git clone --filter=blob:none --sparse https://github.com/Stephenpaul-03/Starter-Kits.git
```

```bash
cd Templates
```

```bash
git sparse-checkout set <folder-name>
```

Now your working directory will only contain the selected starter kit.

> Replace `<folder-name>` with the starter kit you want

