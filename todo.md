# Amen Strong Mobile App - Development TODO

## Phase 1: Project Setup & Core Infrastructure
- [x] Initialize React Native Expo project with Default template
- [x] Install tRPC, React Query, and networking dependencies
- [x] Install camera, image picker, maps, and location services
- [x] Create tRPC client configuration
- [x] Set up authentication context with AsyncStorage
- [x] Create multilingual context (English/Amharic)
- [x] Configure root layout with providers (tRPC, QueryClient, Auth, Language)

## Phase 2: Navigation & Core Screens
- [x] Update tabs layout with Amen Strong navigation (Home, Investors, Wallet, Profile)
- [x] Create Home screen with share statistics
- [x] Create Investors screen with KYC status and purchase history
- [x] Create Wallet screen with balance and transactions
- [x] Create Profile screen with settings and admin access
- [x] Create Auth screen (Login/Signup with email/password)
- [x] Create KYC verification screen with form and document upload
- [x] Create Admin Dashboard screen with tabs

## Phase 3: Feature Screens (Completed)
- [x] Create Project details screen
- [x] Create About screen
- [x] Create Media/Gallery screen
- [x] Create Service Centers screen with map integration
- [x] Create Certificates screen with QR code display
- [ ] Create Transaction history screen
- [ ] Create Deposit/Transfer screens

## Phase 4: Investor Features (In Progress)
- [x] Create KYC verification screen with form and document upload
- [x] Create Wallet screen with balance and transactions
- [x] Create Deposit screen with payment methods
- [x] Create Transfer screen with fee calculation
- [x] Create Certificates screen with tier display
- [x] Create Certificate QR code display screen
- [x] Create Certificate detail screen
- [ ] Create Refund request screen
- [ ] Create Transaction history detailed view

## Phase 5: Admin Features (In Progress)
- [x] Create Admin Content Editor screen
- [x] Create Admin Inventory Manager screen
- [x] Create Admin Service Centers Manager screen
- [ ] Create Admin Feedback Manager screen
- [ ] Create Admin File Upload screen
- [ ] Create Admin Social Share screen
- [ ] Create Admin Statistics screen

## Phase 5: Advanced Features
- [ ] Implement camera integration for facial recognition
- [ ] Implement file upload to S3 storage
- [ ] Integrate Google Maps for service centers
- [ ] Add QR code generation for certificates
- [ ] Implement push notifications
- [ ] Add offline support with local storage
- [ ] Implement biometric authentication (Face ID/Touch ID)

## Phase 6: Testing & Optimization
- [ ] Test all screens on iOS simulator
- [ ] Test all screens on Android emulator
- [ ] Optimize performance and bundle size
- [ ] Add error boundaries and error handling
- [ ] Implement proper loading states
- [ ] Test multilingual support across all screens
- [ ] Accessibility testing

## Phase 7: Deployment Preparation
- [ ] Configure app.json with proper metadata
- [ ] Set up app signing certificates
- [ ] Create app icons and splash screens
- [ ] Build for iOS App Store
- [ ] Build for Google Play Store
- [ ] Set up TestFlight for iOS beta testing
- [ ] Set up Google Play beta testing

## Phase 8: Post-Launch
- [ ] Monitor app performance and crashes
- [ ] Gather user feedback
- [ ] Plan and implement updates
- [ ] Add analytics tracking
- [ ] Optimize based on user behavior

## Known Issues & Notes
- Backend URL hardcoded to deployed website (https://amenstrong-8j73fs4k.manus.space/api/trpc)
- Image uploads need S3 integration in production
- Facial recognition requires camera permissions setup
- Google Maps requires API key configuration
- Biometric auth requires platform-specific setup
