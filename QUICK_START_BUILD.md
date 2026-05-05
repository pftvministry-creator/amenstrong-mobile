# Quick Start - Build & Deploy Amen Smart App

## The Problem We Solved

Previously, we had placeholder files that couldn't be installed. Now we're using **Expo's EAS (Expo Application Services)** to build real, production-ready APK and IPA files that users can actually download and install on their phones.

## What You Need to Do

### Step 1: Create Free Expo Account (5 minutes)
1. Go to https://expo.dev
2. Click "Sign Up"
3. Create account with email/password
4. Verify your email

### Step 2: Login to EAS (2 minutes)
```bash
cd /home/ubuntu/amenstrong-mobile
eas login
# Enter your Expo email and password
```

### Step 3: Build the Apps (30-45 minutes total)

**Option A: Automatic (Recommended)**
```bash
./build-apps.sh
```

**Option B: Manual**
```bash
# Build Android APK (10-15 minutes)
eas build --platform android --non-interactive

# Build iOS IPA (20-30 minutes)
eas build --platform ios --non-interactive
```

### Step 4: Upload to Website (2 minutes)
```bash
cd builds/
manus-upload-file --webdev *.apk *.ipa
```

This will give you URLs like:
- `/manus-storage/amen-smart-v1.0.0_abc123.apk`
- `/manus-storage/amen-smart-v1.0.0_def456.ipa`

### Step 5: Update Website Download Page
Update `/home/ubuntu/amenstrong/client/src/pages/AppDownload.tsx` with the new URLs:

```javascript
const defaultRelease = {
  androidDirectDownloadUrl: "/manus-storage/amen-smart-v1.0.0_abc123.apk",
  iosDirectDownloadUrl: "/manus-storage/amen-smart-v1.0.0_def456.ipa",
  // ... other fields
};
```

## What You'll Get

✅ **Real APK file** (~50-80 MB)
- Fully compiled React Native code
- All native modules included
- Properly signed
- Ready to install on Android devices

✅ **Real IPA file** (~60-100 MB)
- Fully compiled React Native code
- All native modules included
- Properly signed
- Ready to install on iOS devices

## Testing

### Android
1. Download APK to phone
2. Enable "Unknown Sources" in Settings
3. Open APK file → Install
4. Launch "Amen Smart"

### iOS
1. Download IPA to computer
2. Open in Xcode or Apple Configurator
3. Install on iPhone/iPad
4. Launch "Amen Smart"

## Troubleshooting

**Build fails?**
- Check internet connection
- Run `npx tsc --noEmit` to check for errors
- Check app.json is valid JSON

**App won't install?**
- Device must meet OS requirements (Android 8.0+, iOS 12.0+)
- Uninstall previous version first
- Ensure enough storage space

**Need help?**
- https://docs.expo.dev/build/setup/
- https://docs.expo.dev/eas/

## Why This Works

EAS Cloud Build:
1. Takes your React Native code
2. Compiles it to native Android/iOS code
3. Includes all dependencies
4. Signs the app with certificates
5. Returns production-ready files

This is the **industry standard** way to build React Native apps.

---

**Time Investment**: ~45 minutes first time, then 2 minutes for updates

**Result**: Real, working apps that users can download and install!
