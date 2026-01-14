# Fix for java.lang.String cannot be cast to java.lang.Boolean Error

## Root Cause
This error occurs when React Native's native bridge receives a string value where it expects a boolean. This typically happens due to:
1. React Native's New Architecture (Fabric) incompatibility
2. Cached corrupted data in AsyncStorage
3. String values being passed to native props

## Applied Fixes

### 1. Disabled New Architecture ✅
**File:** `app.json`
```json
"newArchEnabled": false
```
The New Architecture can cause type casting issues with some libraries.

### 2. Data Corruption Cleanup ✅
**File:** `App.tsx`
Added automatic data migration on app start:
- Clears old AsyncStorage data with incorrect types
- Sets data version to 2.0.1
- Ensures clean state

### 3. Boolean Safety Throughout App ✅
All boolean props now explicitly wrapped:
- `Boolean(isDarkMode)` → ensures true/false
- `multiline={true}` → explicit boolean
- `loading={Boolean(isGenerating)}` → type-safe
- `disabled={Boolean(isGenerating)}` → type-safe
- All Switch components → wrapped with Boolean()

### 4. Explicit Type Conversion ✅
**Navigation props:**
```typescript
size={Number(size)}
color={String(color)}
```

### 5. Safe Storage Parsing ✅
**File:** `store/useStore.ts`
- Added `parseBoolean()` helper
- Added `safeJSONParse<T>()` helper
- Extra validation for `antiAliasing` and `gyroscopeEnabled`

## How to Apply the Fix

### Method 1: Clean Rebuild (Recommended)
```bash
cd bgmi-mobile-app
./clean-build.sh
```

### Method 2: Manual Steps
```bash
cd bgmi-mobile-app

# Clear all caches
rm -rf node_modules .expo android/app/build android/build
rm -rf $TMPDIR/react-* $TMPDIR/metro-*
watchman watch-del-all

# Reinstall
npm install

# Rebuild
npx expo prebuild --clean
npx expo run:android
```

### Method 3: Quick Test (Development)
```bash
cd bgmi-mobile-app
npx expo start --clear
# Then press 'a' for Android
```

## Verification Steps

1. **App should start without red error screen**
2. **Check console for:** `"Cleared potentially corrupted data"`
3. **Test all screens:** Home, Sensitivity, GFX, Pro Settings, Profile
4. **Test toggle switches:** Dark mode, Gyroscope, Anti-aliasing
5. **Test sensitivity generation:** Both AI and Offline modes

## If Error Persists

### Check React Native Paper Version
```bash
npm list react-native-paper
```
Should be: `^5.14.5`

### Check Expo SDK Version
```bash
npx expo --version
```
Should be: `~54.0.30`

### Nuclear Option - Complete Reset
```bash
# In bgmi-mobile-app directory
rm -rf node_modules package-lock.json
rm -rf android ios .expo
npm install
npx expo prebuild
npx expo run:android
```

### Check Device/Emulator
- Clear app data on device: Settings → Apps → BGMI Pro Tool → Storage → Clear Data
- Or uninstall and reinstall

## Technical Details

### Error Stack Trace Analysis
```
setProperty → updateProperties → createViewInstance
```
This indicates the error happens when:
1. A native view is being created
2. React Native tries to set a property
3. Type mismatch occurs (String vs Boolean)

### Common Culprits
- Switch component `value` prop
- Button `loading` and `disabled` props
- Chip `selected` prop
- TextInput `multiline`, `editable`, `secureTextEntry` props
- Navigation options with boolean flags

### Why This Happens
React Native's bridge serializes data between JS and Native code. When:
- AsyncStorage returns strings (`"true"` instead of `true`)
- JSON.parse fails silently in some contexts
- Props are passed through multiple layers without type validation

### Prevention
Always use:
```typescript
// ✅ Good
<Switch value={Boolean(myValue)} />

// ❌ Bad
<Switch value={myValue} />
```

## Additional Notes

- The `google-services.json` is already configured in `app.json`
- Firebase integration ready (needs proper API keys in `.env.local`)
- Auto-sensitivity feature works offline (no API required)
- Device detection uses `expo-device` package

## Support

If the error still persists after all fixes:
1. Check the exact component name in the error stack
2. Search for that component in the codebase
3. Verify all boolean props are explicitly set
4. Consider downgrading react-native-paper if issue continues

## Last Resort

If nothing works, the issue might be with a specific device/Android version:
- Test on different Android emulator
- Test on physical device
- Check Android API level compatibility (minimum: API 21)
