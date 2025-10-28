# Deployment Guide

## Prerequisites

Before deploying Trade Swift, ensure you have:

- [Node.js](https://nodejs.org/) (v16 or higher)
- [Expo CLI](https://docs.expo.dev/get-started/installation/) or [EAS CLI](https://docs.expo.dev/build/setup/)
- Valid Firebase project
- Clerk authentication setup
- Android Studio (for Android builds)
- Xcode (for iOS builds - macOS only)

## Environment Setup

### 1. Clone and Install

```bash
git clone https://github.com/rav3zster/Trade_swift.git
cd Trade_swift
npm install
```

### 2. Environment Configuration

Create `.env` file:
```env
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_clerk_key_here
EXPO_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key_here
```

### 3. Firebase Configuration

Update `config/FirebaseConfig.js`:
```javascript
const firebaseConfig = {
  apiKey: "your_api_key",
  authDomain: "your_project.firebaseapp.com",
  projectId: "your_project_id",
  storageBucket: "your_project.appspot.com",
  messagingSenderId: "your_sender_id",
  appId: "your_app_id",
  measurementId: "your_measurement_id"
};
```

## Development Build

### Local Development

```bash
# Start development server
npx expo start

# Run on Android
npx expo run:android

# Run on iOS
npx expo run:ios

# Run on Web
npx expo start --web
```

## Production Deployment

### Option 1: EAS Build (Recommended)

#### Setup EAS

```bash
# Install EAS CLI
npm install -g @expo/eas-cli

# Login to Expo account
eas login

# Initialize EAS in your project
eas build:configure
```

#### Configure Build Profiles

Create `eas.json`:
```json
{
  "cli": {
    "version": ">= 0.52.0"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "android": {
        "buildType": "apk"
      },
      "distribution": "internal"
    },
    "production": {
      "android": {
        "buildType": "aab"
      }
    }
  },
  "submit": {
    "production": {}
  }
}
```

#### Build Commands

```bash
# Build APK for testing
eas build --platform android --profile preview

# Build AAB for Play Store
eas build --platform android --profile production

# Build for iOS App Store
eas build --platform ios --profile production

# Build for both platforms
eas build --platform all --profile production
```

### Option 2: Local Build

#### Android Local Build

```bash
# Generate Android project
npx expo run:android --variant release

# Or build APK directly
npx expo build:android --type apk

# Build AAB for Play Store
npx expo build:android --type app-bundle
```

#### iOS Local Build

```bash
# Generate iOS project (macOS only)
npx expo run:ios --configuration Release

# Build for App Store
npx expo build:ios --type archive
```

## App Store Deployment

### Google Play Store

1. **Prepare Release**
   ```bash
   eas build --platform android --profile production
   ```

2. **Upload to Play Console**
   - Go to [Google Play Console](https://play.google.com/console)
   - Create new app or select existing
   - Upload AAB file
   - Complete store listing
   - Set up app signing
   - Submit for review

3. **Store Listing Requirements**
   - App icon (512x512)
   - Screenshots (phone, tablet)
   - Feature graphic (1024x500)
   - App description
   - Privacy policy URL
   - Content rating

### Apple App Store

1. **Prepare Release**
   ```bash
   eas build --platform ios --profile production
   ```

2. **Upload to App Store Connect**
   ```bash
   # Using EAS Submit
   eas submit --platform ios
   
   # Or manually via Xcode/Transporter
   ```

3. **App Store Connect Setup**
   - Create app in [App Store Connect](https://appstoreconnect.apple.com)
   - Upload build
   - Complete app information
   - Set up pricing and availability
   - Submit for review

## Web Deployment

### Netlify Deployment

1. **Build for Web**
   ```bash
   npx expo export --platform web
   ```

2. **Deploy to Netlify**
   ```bash
   # Install Netlify CLI
   npm install -g netlify-cli
   
   # Deploy
   netlify deploy --dir=dist --prod
   ```

### Vercel Deployment

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel --prod
   ```

## Environment Variables for Production

### Firebase Production Setup

1. Create production Firebase project
2. Update environment variables
3. Configure Firestore security rules
4. Set up authentication providers

### Clerk Production Setup

1. Create production Clerk application
2. Configure authentication methods
3. Update publishable key
4. Set up webhooks (if needed)

## Monitoring and Analytics

### Firebase Analytics

Add to `app.json`:
```json
{
  "expo": {
    "plugins": [
      "@react-native-firebase/app",
      "@react-native-firebase/analytics"
    ]
  }
}
```

### Expo Analytics

```javascript
import { Analytics } from 'expo-analytics';

const analytics = new Analytics('UA-XXXXXXXXX-X');
analytics.track('user_action');
```

## Performance Optimization

### Bundle Size Optimization

```bash
# Analyze bundle size
npx expo export --dump-assetmap

# Use Expo bundle analyzer
npx @expo/bundle-analyzer dist/bundles/android-*.js
```

### Image Optimization

- Use WebP format for images
- Implement lazy loading
- Optimize Unsplash URLs with size parameters

### Code Splitting

```javascript
// Lazy load screens
const ProductDetails = lazy(() => import('./screens/ProductDetails'));
```

## CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy Trade Swift

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '16'
        
    - name: Install dependencies
      run: npm install
      
    - name: Build with EAS
      run: |
        npm install -g @expo/eas-cli
        eas build --platform all --non-interactive
      env:
        EXPO_TOKEN: ${{ secrets.EXPO_TOKEN }}
```

## Troubleshooting

### Common Build Issues

1. **Metro bundler issues**
   ```bash
   npx expo start --clear
   ```

2. **Android build fails**
   ```bash
   cd android && ./gradlew clean
   cd .. && npx expo run:android
   ```

3. **iOS build fails**
   ```bash
   cd ios && xcodebuild clean
   cd .. && npx expo run:ios
   ```

### Environment Issues

1. **Missing environment variables**
   - Check `.env` file exists
   - Verify variable names match exactly
   - Restart development server

2. **Firebase connection issues**
   - Verify Firebase config
   - Check API keys
   - Ensure Firestore rules allow access

## Security Checklist

- [ ] Environment variables properly configured
- [ ] Firebase security rules implemented
- [ ] API keys restricted to specific domains/apps
- [ ] Authentication properly configured
- [ ] HTTPS enforced for all connections
- [ ] User input validation implemented
- [ ] Rate limiting configured

## Post-Deployment

### Monitoring

1. Set up error tracking (Sentry, Bugsnag)
2. Monitor app performance
3. Track user analytics
4. Set up crash reporting

### Updates

```bash
# Over-the-air updates with Expo Updates
eas update --branch production --message "Bug fixes and improvements"
```

### Feedback Collection

1. Implement in-app feedback
2. Monitor app store reviews
3. Set up user support channels
4. Track feature usage analytics