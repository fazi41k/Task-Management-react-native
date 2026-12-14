# Taskly — Task Management App (Expo + expo-router)

A cross-platform task manager built with Expo SDK 53, expo-router and React Native.
Log in, add tasks, tick them off, delete them. Everything runs from a single screen and
stays in memory — no backend, no account, nothing leaves the device.

## Features

- Demo login / sign-up flow with basic validation (any email + password gets you in)
- Add a task, mark it done, delete it, see how many are left
- Light and dark theme support through the shared theme hooks
- Runs on Android, iOS and the web from the same codebase

## Run it

```bash
npm install
npx expo start          # then press a / i / w, or scan the QR with Expo Go
```

Platform shortcuts:

```bash
npx expo start --android
npx expo start --ios
npx expo start --web
```

## Verify the build

```bash
npx tsc --noEmit                        # TypeScript
npx expo lint                           # ESLint
npx expo export --platform web --output-dir dist-web
```

## Project layout

```
app/
  _layout.tsx           Root stack + theme provider
  (tabs)/
    _layout.tsx         Tab bar configuration
    index.tsx           Auth screens and the task list
    explore.tsx         Starter explore tab
components/             Themed primitives, parallax header, icon symbols
constants/Colors.ts     Light/dark palette
hooks/                  useColorScheme / useThemeColor
```

## Notes

- Data is not persisted: closing the app clears the list. Add `@react-native-async-storage/async-storage`
  if you want tasks to survive a restart.
- The login screen is a UI demo, not real authentication.
