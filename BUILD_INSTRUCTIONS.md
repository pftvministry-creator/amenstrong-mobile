# Amen Smart - Build Instructions for Real APK/IPA Files

This guide will help you build production-ready APK and IPA files using Expo's EAS (Expo Application Services) cloud build system.

## Prerequisites

1. **Expo Account**: Create a free account at https://expo.dev
2. **EAS CLI**: Already installed globally
3. **Node.js**: Already installed

## Step 1: Create Expo Account

1. Go to https://expo.dev
2. Click "Sign Up"
3. Create your account with email and password
4. Verify your email

## Step 2: Login to EAS

```bash
cd /home/ubuntu/amenstrong-mobile
eas login
```

When prompted:
- Enter your Expo email
- Enter your Expo password

## Step 3: Build Android APK

```bash
eas build --platform android --non-interactive
```

This will:
- Upload your project to Expo's servers
- Build the APK in the cloud (takes ~10-15 minutes)
- Download the APK when complete
- Store it in the `builds/` directory

## Step 4: Build iOS IPA

```bash
eas build --platform ios --non-interactive
```

This will:
- Build the IPA in the cloud (takes ~20-30 minutes)
- Download the IPA when complete
- Store it in the `builds/` directory

## Step 5: Upload to Website

Once builds are complete:

```bash
cd builds/
manus-upload-file --webdev *.apk *.ipa
```

This will give you the storage URLs to update in the website.

## What EAS Build Does

✅ **Compiles your React Native code** into native Android/iOS code
✅ **Signs the APK/IPA** with proper certificates
✅ **Optimizes the app** for production
✅ **Creates installable files** that work on real devices
✅ **Handles all build dependencies** automatically

## File Sizes

- **Android APK**: ~50-80 MB (actual compiled app)
- **iOS IPA**: ~60-100 MB (actual compiled app)

These are much larger than our placeholder files because they contain:
- Compiled React Native code
- All JavaScript bundles
- Native modules (Maps, Camera, etc.)
- Assets and resources
- Signing certificates

## Testing the Build

### Android:
1. Download the APK to your phone
2. Enable "Unknown Sources" in Settings
3. Open the APK file to install
4. Launch "Amen Smart" app

### iOS:
1. Download the IPA to your computer
2. Open in Xcode or use Apple Configurator
3. Install on your iPhone/iPad
4. Launch "Amen Smart" app

## Troubleshooting

### Build Fails
- Check your internet connection
- Ensure app.json is valid JSON
- Check for TypeScript errors: `npx tsc --noEmit`

### App Won't Install
- Ensure your device OS meets minimum requirements
- Try uninstalling any previous version first
- Check device storage space

### Need Help
- Visit: https://docs.expo.dev/build/setup/
- EAS Documentation: https://docs.expo.dev/eas/

## Next Steps

1. Create Expo account
2. Run `eas login`
3. Build Android: `eas build --platform android`
4. Build iOS: `eas build --platform ios`
5. Upload files to website storage
6. Update download URLs in the website

---

**Important**: The files built through EAS are real, production-ready applications that users can download and install on their devices. This is the proper way to distribute React Native apps.
