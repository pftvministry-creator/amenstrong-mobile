# Amen Strong Mobile App - Dependencies

## Required Packages

This document lists all required dependencies for the Amen Strong mobile app and their purposes.

### Core Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `react` | Latest | React library for UI |
| `react-native` | Latest | React Native framework |
| `expo` | Latest | Expo SDK and tooling |
| `expo-router` | Latest | File-based routing for React Native |
| `typescript` | Latest | TypeScript support |

### State Management & Data Fetching

| Package | Version | Purpose |
|---------|---------|---------|
| `@tanstack/react-query` | ^5.90.2 | Server state management |
| `@trpc/client` | ^11.6.0 | tRPC client |
| `@trpc/react-query` | ^11.6.0 | tRPC React Query integration |
| `@trpc/server` | ^11.6.0 | tRPC server utilities |
| `superjson` | ^1.13.3 | JSON serialization with Date support |

### Authentication

| Package | Version | Purpose |
|---------|---------|---------|
| `@react-native-async-storage/async-storage` | Latest | Persistent local storage |
| `jose` | 6.1.0 | JWT token handling |
| `cookie` | ^1.0.2 | Cookie parsing and management |

### UI & Styling

| Package | Version | Purpose |
|---------|---------|---------|
| `lucide-react-native` | Latest | Icon library |
| `react-native-qrcode-svg` | Latest | QR code generation |

### Camera & Media

| Package | Version | Purpose |
|---------|---------|---------|
| `expo-camera` | Latest | Camera access |
| `expo-image-picker` | Latest | Image/file picker |
| `expo-media-library` | Latest | Media library access |

### Maps & Location

| Package | Version | Purpose |
|---------|---------|---------|
| `expo-location` | Latest | GPS location services |
| `react-native-maps` | Latest | Map display and markers |

### Storage & File Handling

| Package | Version | Purpose |
|---------|---------|---------|
| `@aws-sdk/client-s3` | ^3.693.0 | AWS S3 client |
| `@aws-sdk/s3-request-presigner` | ^3.693.0 | S3 presigned URLs |

### Utilities

| Package | Version | Purpose |
|---------|---------|---------|
| `date-fns` | ^4.1.0 | Date formatting and manipulation |
| `dotenv` | ^17.2.2 | Environment variable management |

### Database

| Package | Version | Purpose |
|---------|---------|---------|
| `drizzle-orm` | ^0.44.5 | ORM for database queries |
| `mysql2` | ^3.15.0 | MySQL database driver |

## Development Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `@types/react` | Latest | React type definitions |
| `@types/react-native` | Latest | React Native type definitions |
| `@types/node` | Latest | Node.js type definitions |
| `drizzle-kit` | ^0.31.4 | Database migration tools |
| `vitest` | Latest | Unit testing framework |
| `prettier` | Latest | Code formatting |
| `eslint` | Latest | Code linting |

## Installation

### Install All Dependencies

```bash
npm install
```

### Install Specific Package

```bash
npm install package-name
```

### Install Development Dependency

```bash
npm install --save-dev package-name
```

## Updating Dependencies

### Check for Updates

```bash
npm outdated
```

### Update All Dependencies

```bash
npm update
```

### Update Specific Package

```bash
npm install package-name@latest
```

## Managing Native Modules

Some packages require native code compilation. When adding these packages:

1. Run `npm install`
2. Rebuild native modules: `npx expo prebuild --clean`
3. Restart dev server: `npm start`

### Common Native Packages

- `react-native-maps`
- `expo-camera`
- `expo-location`
- `@react-native-async-storage/async-storage`

## Environment Variables

Required environment variables:

```
# Backend API
VITE_FRONTEND_FORGE_API_URL=https://api.example.com
VITE_FRONTEND_FORGE_API_KEY=your-api-key

# OAuth
VITE_OAUTH_PORTAL_URL=https://oauth.example.com
VITE_APP_ID=your-app-id

# Analytics (optional)
VITE_ANALYTICS_ENDPOINT=https://analytics.example.com
VITE_ANALYTICS_WEBSITE_ID=your-website-id
```

## Troubleshooting

### Dependency Conflicts

If you encounter dependency conflicts:

```bash
npm install --legacy-peer-deps
```

### Clear Cache

```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Rebuild Native Modules

```bash
npx expo prebuild --clean
npm start
```

## Performance Tips

1. **Lazy Load**: Only import what you need
2. **Tree Shaking**: Use ES6 imports for better tree shaking
3. **Code Splitting**: Split large components into separate files
4. **Memoization**: Use React.memo for expensive components

## Security

- Keep dependencies up to date
- Run `npm audit` regularly
- Review security advisories: `npm audit --audit-level=moderate`
- Use `npm ci` for reproducible installs in CI/CD

## References

- [npm Documentation](https://docs.npmjs.com/)
- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [tRPC Documentation](https://trpc.io/)
