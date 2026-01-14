# BGMI Pro Tool - Mobile App

This is the mobile application for BGMI Pro Tool built with React Native and Expo.

## Features

- 🎯 AI-Powered Sensitivity Generator
- ⚙️ GFX Tool for Graphics Optimization
- 🏆 Pro Player Settings Database
- 🔫 Weapon Combo Advisor
- 📊 User Profile Management

## Prerequisites

- Node.js 18.x or later
- npm, yarn, or pnpm
- Expo CLI
- iOS Simulator (macOS) or Android Emulator

## Installation

```bash
# Install dependencies
npm install

# Start the development server
npm start

# Run on Android
npm run android

# Run on iOS (macOS only)
npm run ios

# Run on web
npm run web
```

## Environment Variables

Create a `.env` file in the root directory:

```env
EXPO_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
```

## Project Structure

```
bgmi-mobile-app/
├── App.tsx                 # Main app component with navigation
├── screens/                # Screen components
│   ├── HomeScreen.tsx
│   ├── SensitivityScreen.tsx
│   ├── GFXToolScreen.tsx
│   ├── ProSettingsScreen.tsx
│   └── ProfileScreen.tsx
├── store/                  # Zustand state management
│   └── useStore.ts
├── services/               # API services
│   └── geminiService.ts
├── data/                   # Static data
│   ├── proPlayerSettings.ts
│   └── weaponCombos.ts
└── types/                  # TypeScript types
    └── index.ts
```

## Building for Production

### Android
```bash
# Build APK
eas build --platform android --profile preview

# Build AAB for Play Store
eas build --platform android --profile production
```

### iOS
```bash
# Build for TestFlight
eas build --platform ios --profile production
```

## Technologies Used

- React Native
- Expo
- TypeScript
- React Navigation
- React Native Paper
- Zustand (State Management)
- Axios
- AsyncStorage

## License

MIT License - see LICENSE file for details
