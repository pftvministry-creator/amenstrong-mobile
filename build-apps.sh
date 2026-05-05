#!/bin/bash

# Amen Smart - Build Script for Real APK/IPA Files
# This script automates the EAS build process

set -e

echo "🚀 Amen Smart - Building Real APK/IPA Files"
echo "==========================================="
echo ""

# Check if EAS is installed
if ! command -v eas &> /dev/null; then
    echo "❌ EAS CLI not found. Installing..."
    npm install -g eas-cli@latest
fi

# Check if user is logged in
echo "📝 Checking Expo login..."
if ! eas whoami &> /dev/null; then
    echo "⚠️  You need to log in to Expo first"
    echo "Run: eas login"
    echo ""
    echo "Then run this script again"
    exit 1
fi

echo "✅ Logged in to Expo"
echo ""

# Create builds directory
mkdir -p builds

# Build Android APK
echo "📱 Building Android APK..."
echo "This may take 10-15 minutes..."
eas build --platform android --non-interactive

echo ""
echo "🍎 Building iOS IPA..."
echo "This may take 20-30 minutes..."
eas build --platform ios --non-interactive

echo ""
echo "✅ Build Complete!"
echo ""
echo "📦 Your app files are ready:"
ls -lh builds/*.apk builds/*.ipa 2>/dev/null || echo "No files found"

echo ""
echo "📤 Next step: Upload to website"
echo "cd builds/"
echo "manus-upload-file --webdev *.apk *.ipa"
