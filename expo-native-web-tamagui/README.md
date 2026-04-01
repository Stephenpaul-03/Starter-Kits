# expo_native_web_starter

A minimal **Expo + Expo Router** starter that runs on **iOS, Android, and Web** using **Tamagui** for UI.

## Stack

* Expo (React Native + React Native Web)
* Expo Router (routes live in `app/`)
* Tamagui UI (configured in `tamagui.config.ts`)
* Redux Toolkit
* Theme follows the **system theme** on both mobile + web by default (with an optional override via `ThemeContext`)

> Note: NativeWind/Tailwind are not used in this repo (styling is handled via Tamagui).

## Requirements

* Node.js
* npm or yarn
* Expo CLI

  ```
  npm install -g expo
  ```

## Install

```bash
npm install
```

or

```bash
yarn
```

## Run

```bash
npm start
```

## Platform scripts

* `npm run web` – run dev server for web
* `npm run android` – run on Android device/emulator
* `npm run ios` – run on iOS simulator
* `npm run lint` – run ESLint

## Static web export

This project supports Expo’s static web export (outputs to `dist/`):

```bash
npx expo export --platform web
```

## Rename the Project

This template ships with the default name:

```
expo_native_web_starter
```

Since this is an **Expo project**, you do NOT use `react-native-rename`.

Instead, rename through Expo config.

### Step 1: Edit `app.json` or `app.config.ts`

Change:

```json
{
  "expo": {
    "name": "Expo Native Web Starter",
    "slug": "expo-native-web-starter",
    "scheme": "starter",
    "ios": {
      "bundleIdentifier": "com.yourname.starter"
    },
    "android": {
      "package": "com.yourname.starter"
    }
  }
}
```

### Step 2: Regenerate native projects

```bash
npx expo prebuild --clean
```

This recreates `ios/` and `android/` with the new name and IDs applied correctly.


### Step 3 (Optional): Rename the folder

This is just cosmetic:

```bash
mv expo_native_web_starter MyApp
```

Expo does not care about the folder name. Only the config.

