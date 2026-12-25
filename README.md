# BGMI Pro Tool (mobile)

An Expo / React Native app that helps BGMI (Battlegrounds Mobile India) players choose
aim sensitivity and graphics settings. It does not modify the game: you copy the values
and enter them in BGMI yourself. Not affiliated with Krafton.

<p>
  <img src="docs/screenshots/home.png" alt="Home screen" width="200">
  <img src="docs/screenshots/sensitivity.png" alt="Generated sensitivity settings" width="200">
  <img src="docs/screenshots/weapon-combos.png" alt="Weapon combos" width="200">
  <img src="docs/screenshots/profile.png" alt="Profile" width="200">
</p>

_Screenshots are from the web build._

## Features

- **Sensitivity generator** for camera, ADS and gyroscope values.
  - _Offline mode_ (default): picks a preset for the device class, then scales it by
    playstyle and finger setup.
  - _AI mode_ (optional): asks Google Gemini. If the request fails or the reply is
    incomplete, the app falls back to offline mode.
- **GFX planner:** save the graphics options you want and follow the steps to set them in game.
- **Sample presets** listed under well-known player names. They are example values and
  have not been verified with those players.
- **Weapon combos** filtered by playstyle.
- **Profile** and dark/light theme, stored on the device with AsyncStorage.

## Run it

You need Node.js 20.19.4 or later.

```bash
npm ci
npm start          # then scan the QR code with Expo Go, or press a / i / w
npm run web        # run in a browser
npm run android    # native build (needs Android Studio and the Android SDK)
npm run ios        # native build (needs macOS and Xcode)
```

## AI mode (optional)

```bash
cp .env.example .env
# then set EXPO_PUBLIC_GEMINI_API_KEY in .env and restart the dev server
```

| Variable | Required | Purpose |
|----------|----------|---------|
| `EXPO_PUBLIC_GEMINI_API_KEY` | No | Turns on AI mode |
| `EXPO_PUBLIC_GEMINI_MODEL` | No | Model ID, `gemini-3.8-flash` by default |

**Security:** Expo copies `EXPO_PUBLIC_*` values into the app bundle, so anyone who has
the app can read the key. Use this for local development or your own device only. A
public release should send AI requests through a server that keeps the key.

## Check it

```bash
npm run typecheck
npm test
npx expo export --platform android --platform web   # both bundles must build
```

CI runs the same steps on every pull request.

## Build an APK

Cloud builds use [EAS Build](https://docs.expo.dev/build/introduction/) and need a free
Expo account.

```bash
npx eas-cli@latest init                                        # once: links the project
npx eas-cli@latest build --platform android --profile preview  # installable APK
npx eas-cli@latest build --platform android --profile production  # AAB for Play Store
```

## Layout

```
App.tsx        navigation and theme
screens/       one file per screen
components/    the "apply settings" guide
services/      offline generator, Gemini client, clipboard and share text
store/         Zustand store, persisted with AsyncStorage
data/          sample presets and weapon combos
__tests__/     Jest tests
```

## Design notes

- **AI replies are treated as untrusted input.** Every number is checked and capped at
  300 before the UI reads it, so a partial reply cannot crash the screen.
- **Device matching uses whole words.** "S23" does not match "S23 Ultra", and a
  single letter does not match any device.

## Known limits

- Many Android phones report a model code (such as `SM-S918B`) instead of a marketing
  name. The offline generator then uses a mid-range preset; type the device name for a
  closer match.
- Offline presets are hand-written rules, not measurements.
