# Amen Strong Mobile App - Development Guide

## Overview

This is a comprehensive React Native mobile application built with Expo, providing full feature parity with the Amen Strong website. The app is designed for iOS and Android platforms with a focus on user experience, security, and performance.

## Architecture

### Technology Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **State Management**: React Context API + React Query
- **API Communication**: tRPC with Superjson
- **UI Components**: Custom components with React Native
- **Styling**: React Native StyleSheet
- **Authentication**: Manus OAuth + Session Cookies
- **Database**: Connected to backend MySQL/TiDB

### Project Structure

```
amenstrong-mobile/
├── app/                          # Expo Router screens
│   ├── (tabs)/                  # Tab-based navigation
│   ├── admin-*.tsx              # Admin management screens
│   ├── certificate-*.tsx        # Certificate screens
│   ├── [other].tsx              # Feature screens
│   └── _layout.tsx              # Root layout
├── lib/
│   ├── trpc.ts                  # tRPC client setup
│   └── trpcClient.ts            # tRPC initialization
├── contexts/
│   ├── AuthContext.tsx          # Authentication state
│   └── LanguageContext.tsx      # Multilingual support
├── components/                  # Reusable UI components
├── constants/                   # App constants
├── hooks/                       # Custom React hooks
├── assets/                      # Images and media
├── package.json                 # Dependencies
├── app.json                     # Expo configuration
├── todo.md                      # Development tracking
└── MOBILE_APP_README.md        # User documentation
```

## Development Workflow

### Getting Started

1. **Install dependencies**:
   ```bash
   cd amenstrong-mobile
   npm install
   ```

2. **Start development server**:
   ```bash
   npm start
   ```

3. **Run on iOS** (macOS only):
   ```bash
   npm run ios
   ```

4. **Run on Android**:
   ```bash
   npm run android
   ```

### Adding New Screens

1. Create a new file in `app/` directory:
   ```bash
   touch app/feature-name.tsx
   ```

2. Use the standard screen template:
   ```tsx
   import { StyleSheet, View, Text, ScrollView, TouchableOpacity } from 'react-native';
   import { useLanguage } from '@/contexts/LanguageContext';
   import { router } from 'expo-router';

   export default function FeatureScreen() {
     const { t, language } = useLanguage();

     return (
       <View style={styles.container}>
         {/* Header */}
         <View style={styles.header}>
           <TouchableOpacity onPress={() => router.back()}>
             <Text style={styles.backButton}>‹ {t('common.back')}</Text>
           </TouchableOpacity>
           <Text style={styles.title}>Feature Title</Text>
         </View>

         {/* Content */}
         <ScrollView style={styles.content}>
           {/* Your content here */}
         </ScrollView>
       </View>
     );
   }

   const styles = StyleSheet.create({
     container: { flex: 1, backgroundColor: '#0a0e27' },
     header: { /* ... */ },
     content: { /* ... */ },
   });
   ```

3. Update navigation in `app/(tabs)/_layout.tsx` if needed

### Adding New tRPC Procedures

1. Add procedure to backend `server/routers.ts`:
   ```ts
   export const appRouter = router({
     feature: router({
       getData: publicProcedure.query(async () => {
         // Implementation
       }),
     }),
   });
   ```

2. Use in mobile app:
   ```tsx
   const { data, isLoading } = trpc.feature.getData.useQuery();
   ```

### Styling Guidelines

**Color Palette:**
- Background: `#0a0e27` (Deep Royal Blue)
- Secondary: `#1a1f3a` (Lighter Blue)
- Accent: `#D4AF37` (Gold)
- Text: `#ffffff` (White), `#b0b0b0` (Gray)

**Component Patterns:**
- All screens have consistent header with back button
- Cards use left border accent: `borderLeftWidth: 4, borderLeftColor: '#D4AF37'`
- Buttons use gold background for primary actions
- Spacing: 16px padding for content sections
- Border radius: 8px for cards and inputs

### Multilingual Support

**Adding Translations:**

1. Update `contexts/LanguageContext.tsx`:
   ```tsx
   const translations = {
     en: {
       'feature.title': 'Feature Title',
       'feature.description': 'Feature description',
     },
     am: {
       'feature.title': 'ባህሪ ርዕስ',
       'feature.description': 'ባህሪ ገለጻ',
     },
   };
   ```

2. Use in components:
   ```tsx
   const { t, language } = useLanguage();
   <Text>{t('feature.title')}</Text>
   ```

## Authentication Flow

### Login/Signup

1. User enters email and password
2. Backend validates credentials
3. Session cookie created and stored
4. User redirected to home screen
5. Session persists across app restarts

### Protected Routes

```tsx
if (!isAuthenticated) {
  return <LoginPrompt />;
}
```

### Admin Access

```tsx
if (user?.role !== 'admin') {
  return <AccessDenied />;
}
```

## Data Management

### Fetching Data

```tsx
// Query
const { data, isLoading, error } = trpc.feature.getData.useQuery();

// With parameters
const { data } = trpc.feature.getById.useQuery({ id: '123' });

// Conditional query
const { data } = trpc.feature.getData.useQuery(
  undefined,
  { enabled: isAuthenticated }
);
```

### Mutating Data

```tsx
// Simple mutation
const mutation = trpc.feature.create.useMutation();
await mutation.mutateAsync({ name: 'value' });

// With callbacks
const mutation = trpc.feature.create.useMutation({
  onSuccess: () => {
    Alert.alert('Success', 'Item created');
  },
  onError: (error) => {
    Alert.alert('Error', error.message);
  },
});
```

## Error Handling

### API Errors

```tsx
try {
  await mutation.mutateAsync(data);
} catch (error: any) {
  Alert.alert(
    language === 'en' ? 'Error' : 'ስህተት',
    error.message || 'An error occurred'
  );
}
```

### Loading States

```tsx
{isLoading ? (
  <ActivityIndicator size="large" color="#D4AF37" />
) : (
  <Content />
)}
```

### Empty States

```tsx
{data && data.length > 0 ? (
  <List data={data} />
) : (
  <Text style={styles.emptyText}>No items found</Text>
)}
```

## Testing

### Manual Testing Checklist

- [ ] Test all screens on iOS simulator
- [ ] Test all screens on Android emulator
- [ ] Verify authentication flow (login/signup/logout)
- [ ] Test multilingual support (English/Amharic)
- [ ] Verify tRPC data fetching
- [ ] Test navigation between screens
- [ ] Verify error handling and loading states
- [ ] Test admin features with admin account
- [ ] Test form validation
- [ ] Verify payment flows
- [ ] Test certificate QR code generation

### Device Testing

- [ ] Test on physical iOS device
- [ ] Test on physical Android device
- [ ] Verify camera permissions
- [ ] Verify location permissions
- [ ] Test offline functionality
- [ ] Test app performance under load

## Performance Optimization

### Best Practices

1. **Memoization**: Use `useMemo` for expensive computations
2. **Lazy Loading**: Load screens only when needed
3. **Image Optimization**: Use appropriately sized images
4. **Query Optimization**: Only fetch required data
5. **Component Splitting**: Break large components into smaller ones

### Common Pitfalls

- Don't create new objects/arrays in render
- Don't call hooks conditionally
- Don't mutate state directly
- Don't use inline styles for performance-critical components

## Deployment

### iOS App Store

1. Generate app signing certificates
2. Create App Store Connect app
3. Configure app.json:
   ```json
   {
     "ios": {
       "bundleIdentifier": "com.amenstrong.app",
       "buildNumber": "1"
     }
   }
   ```
4. Build with `eas build --platform ios`
5. Submit to App Store Review

### Google Play Store

1. Generate signing key
2. Create Google Play Console app
3. Configure app.json:
   ```json
   {
     "android": {
       "package": "com.amenstrong.app",
       "versionCode": 1
     }
   }
   ```
4. Build with `eas build --platform android`
5. Submit to Google Play Review

## Troubleshooting

### Common Issues

**Issue**: App won't start
- **Solution**: Clear cache and reinstall dependencies
  ```bash
  npm cache clean --force
  rm -rf node_modules package-lock.json
  npm install
  ```

**Issue**: tRPC connection fails
- **Solution**: Check backend URL in `lib/trpcClient.ts`
- Verify backend is running and accessible

**Issue**: Authentication not working
- **Solution**: Clear AsyncStorage and login again
- Check browser console for OAuth errors

**Issue**: Styles not applying
- **Solution**: Verify color values match design system
- Check if StyleSheet is properly imported

## Future Enhancements

- [ ] Push notifications
- [ ] Offline support with local caching
- [ ] Biometric authentication (Face ID/Touch ID)
- [ ] Advanced analytics
- [ ] Real-time notifications
- [ ] Video streaming for project updates
- [ ] In-app messaging
- [ ] Advanced search and filtering
- [ ] Dark/Light theme toggle
- [ ] App performance monitoring

## Support

For issues or questions:
- Email: amenstrongbusiness@gmail.com
- Phone: +251 921 497 540
- GitHub Issues: [Create an issue]

## License

This project is proprietary software for Amen Strong Business Group.
