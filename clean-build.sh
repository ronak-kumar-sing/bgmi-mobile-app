#!/bin/bash

# BGMI Mobile App - Clean Build Script
# This script performs a complete clean rebuild to fix native casting issues

echo "🧹 Starting complete clean rebuild..."

# Navigate to app directory
cd "$(dirname "$0")"

# Stop any running Metro bundlers
echo "⏹️  Stopping Metro bundler..."
pkill -f "node.*metro" || true

# Clear all caches
echo "🗑️  Clearing all caches..."
rm -rf node_modules
rm -rf .expo
rm -rf android/app/build
rm -rf android/build
rm -rf ios/build
rm -rf $TMPDIR/react-*
rm -rf $TMPDIR/metro-*
rm -rf ~/.expo/cache

# Clear watchman
echo "👁️  Clearing Watchman..."
watchman watch-del-all 2>/dev/null || true

# Reinstall dependencies
echo "📦 Reinstalling dependencies..."
npm install

# Clear AsyncStorage data version to force data migration
echo "🔄 Preparing data migration..."
# This will happen automatically on app start

# Prebuild native projects
echo "🏗️  Prebuilding native projects..."
npx expo prebuild --clean

# Build Android
echo "🤖 Building Android app..."
npx expo run:android

echo "✅ Build complete! The app should now work without casting errors."
