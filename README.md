# worklets-ota-sourcemap-repro

Minimal repro for [react-native-reanimated#9600](https://github.com/software-mansion/react-native-reanimated/issues/9600): **debug native build** + **release EAS Update bundle** crashes at startup on `react-native-worklets` 0.9.1.

## Versions

- `react-native-worklets` 0.9.1
- `react-native-reanimated` 4.4.x
- Expo SDK 56 / React Native 0.85.x
- Hermes, New Architecture

## Prerequisites

- [Expo account](https://expo.dev) and EAS CLI (`npm install -g eas-cli`)
- Physical device or emulator

## Reproduce the crash

1. Install dependencies:

   ```bash
   npm install
   ```

2. Link the project to Expo (creates `projectId` in `app.config.js`):

   ```bash
   npx eas init
   ```

3. Build a **development** native app (debug native, `evalWithSourceMap` available):

   ```bash
   npx eas build --profile development --platform ios
   # or --platform android
   ```

4. Install the build on a device.

5. Publish a **release-transformed** JS bundle (normal OTA / export path):

   ```bash
   npx eas update --channel development --message "repro release bundle"
   ```

6. Force-quit the app, reopen it so it downloads the update.

**Expected (bug):** Immediate crash:

```text
Error parsing source map:1:1: JSON object or array expected
    at evalWithSourceMap (native)
```

Stack includes `NativeWorklets` during module load.

## Control: local Metro (works)

```bash
npx expo start --dev-client
```

Dev bundles include worklet source maps; the app starts normally.

## Control: release native (works)

A **release** EAS build with the same OTA bundle does not use `evalWithSourceMap` in `UnpackerLoader` (`#else` path) and typically does not hit this crash.

## Root cause (summary)

`NativeWorklets.installUnpackers` passes `__initData.sourceMap ?? ''` into `loadUnpackers`. Release OTA bundles omit `sourceMap`; debug native calls `evalWithSourceMap` with an empty string. See issue #9600.
