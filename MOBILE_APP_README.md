# Amen Strong Mobile App

A React Native mobile application for iOS and Android built with Expo, featuring full feature parity with the web application including investor management, wallet system, KYC verification, and admin dashboard.

## Project Structure

```
amenstrong-mobile/
├── app/                          # Expo Router screens
│   ├── (tabs)/                  # Tab-based navigation
│   │   ├── _layout.tsx          # Tab layout configuration
│   │   ├── index.tsx            # Home screen
│   │   ├── investors.tsx        # Investor relations screen
│   │   ├── wallet.tsx           # Digital wallet screen
│   │   └── profile.tsx          # User profile screen
│   ├── _layout.tsx              # Root layout with providers
│   ├── auth.tsx                 # Authentication screen
│   ├── kyc.tsx                  # KYC verification screen
│   ├── admin.tsx                # Admin dashboard
│   ├── project.tsx              # Project details screen
│   └── service-centers.tsx      # Service centers screen
├── lib/
│   ├── trpc.ts                  # tRPC client configuration
│   └── trpcClient.ts            # tRPC client initialization
├── contexts/
│   ├── AuthContext.tsx          # Authentication context
│   └── LanguageContext.tsx      # Multilingual support context
├── components/                  # Reusable UI components
├── constants/                   # App constants
├── hooks/                       # Custom React hooks
├── assets/                      # Images and media
├── todo.md                      # Development tracking
└── package.json                 # Dependencies

```

## Key Features

### User Features
- **Home Screen**: Display share statistics and project overview
- **Investor Relations**: KYC verification, share purchase history, and certificates
- **Digital Wallet**: Balance tracking, transaction history, deposits, and transfers
- **User Profile**: Account settings, language preferences, and profile management
- **Project Details**: Comprehensive project information and timeline
- **Service Centers**: Locate and contact service centers with map integration

### Authentication
- Email/Password authentication with secure password hashing
- Manus OAuth integration
- Session management with AsyncStorage
- Protected routes for authenticated users

### Admin Features
- Admin dashboard with overview statistics
- Content editor for page management
- Feedback management
- Share inventory tracking
- Service center management
- File upload management

### Multilingual Support
- Full English and Amharic language support
- Language preference saved to local storage
- All screens and components translated

### Design
- Neo-Futurism design style with Deep Royal Blue (#0a0e27), Gold (#D4AF37), and White
- Consistent color scheme across all screens
- Responsive layout for various screen sizes
- Smooth animations and transitions

## Setup & Installation

### Prerequisites
- Node.js 18+ and npm/pnpm
- Expo CLI: `npm install -g expo-cli`
- iOS: Xcode and simulator (macOS only)
- Android: Android Studio and emulator

### Installation Steps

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

5. **Run on Web**:
   ```bash
   npm run web
   ```

## Backend Integration

The app connects to the deployed Amen Strong website backend at:
```
https://amenstrong-8j73fs4k.manus.space/api/trpc
```

### tRPC Procedures Available

**Authentication**
- `trpc.auth.me.useQuery()` - Get current user
- `trpc.auth.logout.useMutation()` - Logout user
- `trpc.auth.email.login.useMutation()` - Email login
- `trpc.auth.email.signup.useMutation()` - Email signup

**Investors**
- `trpc.investors.getProfile.useQuery()` - Get investor profile
- `trpc.investors.getSharePurchases.useQuery()` - Get purchase history
- `trpc.investors.getFeedback.useQuery()` - Get feedback submissions

**Wallet**
- `trpc.wallet.getWallet.useQuery()` - Get wallet details
- `trpc.wallet.getTransactions.useQuery()` - Get transaction history

**KYC**
- `trpc.kyc.submitKYC.useMutation()` - Submit KYC information

**Locations**
- `trpc.locations.getShareStats.useQuery()` - Get share statistics
- `trpc.locations.getServiceCenters.useQuery()` - Get service centers

## Development Workflow

### Adding a New Screen

1. Create a new file in `app/` directory
2. Import necessary hooks and contexts
3. Use tRPC queries/mutations for data fetching
4. Apply Neo-Futurism styling with consistent colors
5. Add multilingual support using `useLanguage()` hook
6. Update navigation if needed

### Adding a New Feature

1. Create tRPC procedures in the backend (if needed)
2. Create UI components in the mobile app
3. Connect components to tRPC procedures
4. Add translations to LanguageContext
5. Test on both iOS and Android
6. Update todo.md with completion status

### Styling Guidelines

- Use the Neo-Futurism color palette:
  - Background: `#0a0e27` (Deep Royal Blue)
  - Secondary: `#1a1f3a` (Lighter Blue)
  - Accent: `#D4AF37` (Gold)
  - Text: `#ffffff` (White), `#b0b0b0` (Gray)
- Maintain consistent spacing and padding
- Use border-left for accent highlights
- Apply rounded corners (8px) for cards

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

### Device Testing
- [ ] Test on physical iOS device
- [ ] Test on physical Android device
- [ ] Verify camera permissions
- [ ] Verify location permissions
- [ ] Test offline functionality

## Deployment

### iOS App Store

1. Generate app signing certificates
2. Create App Store Connect app
3. Configure app.json with proper metadata
4. Build with `eas build --platform ios`
5. Submit to App Store Review

### Google Play Store

1. Generate signing key
2. Create Google Play Console app
3. Configure app.json with proper metadata
4. Build with `eas build --platform android`
5. Submit to Google Play Review

## Known Issues & Limitations

- Image uploads require S3 integration in production
- Facial recognition requires camera permissions setup
- Google Maps requires API key configuration
- Biometric authentication requires platform-specific setup
- Some features may require additional backend endpoints

## Future Enhancements

- Push notifications
- Offline support with local caching
- Biometric authentication (Face ID/Touch ID)
- Advanced analytics
- Real-time notifications
- Video streaming for project updates
- In-app messaging
- Advanced search and filtering

## Support & Contact

For issues or questions about the mobile app:
- Email: amenstrongbusiness@gmail.com
- Phone: +251 921 497 540

## License

This project is proprietary software for Amen Strong Business Group.
