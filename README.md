# Trade Swift 🛒

A modern, feature-rich marketplace mobile application built with React Native and Expo, powered by Firebase backend and Clerk authentication.

## 📱 Overview

Trade Swift is a comprehensive marketplace app that allows users to buy and sell products across multiple categories. The app features a clean, intuitive interface with real-time messaging, product management, and secure authentication.

## ✨ Features

### 🛍️ **Marketplace Features**
- Browse products across 6 categories: Clothing, Electronics, Furniture, Books, Sports, and Sneakers
- Advanced search and filtering capabilities
- Product details with high-quality images
- User ratings and reviews
- Favorites/Wishlist functionality

### 👤 **User Management**
- Secure authentication via Clerk
- User profiles with contact information
- Product posting and management
- Real-time messaging between buyers and sellers

### 🎨 **UI/UX**
- Modern, responsive design
- Dynamic product card layouts
- Category-based product filtering
- Professional product imagery via Unsplash
- Optimized for both iOS and Android

### 🔧 **Technical Features**
- Firebase Firestore for real-time database
- Cloud-based image storage
- Push notifications (ready for implementation)
- Offline capability
- Cross-platform compatibility

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/rav3zster/Trade_swift.git
   cd Trade_swift
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npx expo start
   ```

4. **Run on device/simulator**
   - **Android**: `npx expo run:android`
   - **iOS**: `npx expo run:ios`
   - **Web**: `npx expo start --web`

## 📱 Building for Production

### Using EAS Build (Recommended)

1. **Install EAS CLI**
   ```bash
   npm install -g @expo/eas-cli
   ```

2. **Login to Expo**
   ```bash
   eas login
   ```

3. **Build APK/IPA**
   ```bash
   # Android APK
   eas build --platform android --profile preview
   
   # iOS App
   eas build --platform ios --profile preview
   
   # Both platforms
   eas build --platform all
   ```

### Local Build

```bash
# Android
npx expo run:android --variant release

# iOS
npx expo run:ios --configuration Release
```

## 🗂️ Project Structure

```
Trade_swift/
├── app/                      # App screens and navigation
│   ├── (tabs)/              # Tab-based navigation screens
│   ├── add-new-product/     # Product posting screen
│   ├── chat/                # Messaging interface
│   ├── login/               # Authentication screen
│   ├── product-details/     # Product detail view
│   └── User-post/           # User's posted products
├── assets/                  # Static assets
│   ├── fonts/              # Custom fonts
│   └── images/             # App icons and images
├── components/             # Reusable UI components
│   ├── Home/               # Home screen components
│   ├── ProductDetails/     # Product detail components
│   └── inbox/              # Messaging components
├── config/                 # Configuration files
├── constants/              # App constants and themes
├── scripts/                # Database management scripts
└── Shared/                 # Shared utilities and components
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_key_here
EXPO_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key_here
```

### Firebase Setup

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Firestore Database
3. Update `config/FirebaseConfig.js` with your Firebase config
4. Set up authentication methods in Firebase Console

### Clerk Authentication Setup

1. Create account at [Clerk.dev](https://clerk.dev/)
2. Create a new application
3. Copy the publishable key to your `.env` file
4. Configure authentication methods in Clerk dashboard

## 📊 Database Structure

### Collections

#### Categories
```javascript
{
  name: "String",
  imageUrl: "String (Unsplash URL)"
}
```

#### Products
```javascript
{
  id: "String",
  name: "String",
  brand: "String", 
  category: "String",
  price: "String",
  location: "String",
  address: "String",
  about: "String",
  imageUrl: "String",
  username: "String",
  email: "String",
  userImage: "String"
}
```

#### Sliders
```javascript
{
  name: "String",
  imageUrl: "String"
}
```

### Database Scripts

Run these scripts to populate your database:

```bash
# Add sample products across all categories
node scripts/addSampleProducts.js

# Add sneakers category and products
node scripts/addSneakersCategory.js

# Update categories and products (cleanup)
node scripts/updateProductsAndCategories.js
```

## 🎨 UI Components

### Key Components

- **ProductListItem**: Responsive product cards with variant support
- **Category**: Horizontal scrolling category selector
- **SearchModal**: Advanced search functionality
- **OwnerInfo**: Seller contact and messaging
- **MarkFav**: Favorites/wishlist functionality

### Design System

- **Colors**: Defined in `constants/Colors.ts`
- **Fonts**: Custom Outfit font family
- **Layout**: Responsive design with dynamic sizing
- **Images**: Professional Unsplash imagery

## 🔌 API Integration

### Firebase Firestore
- Real-time data synchronization
- Offline support
- Scalable NoSQL database
- Security rules implementation

### Clerk Authentication
- Social login (Google, Facebook, etc.)
- Email/password authentication
- Session management
- User profile management

## 📱 Supported Platforms

- ✅ **Android** (API level 21+)
- ✅ **iOS** (iOS 11+)
- ✅ **Web** (Progressive Web App)

## 🛠️ Development

### Code Style
- ESLint configuration included
- Prettier formatting
- TypeScript support for constants
- Component-based architecture

### Testing
```bash
# Run tests (when implemented)
npm test

# Run linting
npm run lint
```

## 📈 Performance Optimization

- **Image Optimization**: Unsplash URLs with size parameters
- **Component Variants**: Dynamic sizing based on context
- **Lazy Loading**: Implemented for product lists
- **Memory Management**: Optimized FlatList usage

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Expo Team** for the amazing development platform
- **Firebase** for backend services
- **Clerk** for authentication services
- **Unsplash** for high-quality product images
- **React Native Community** for excellent libraries

## 📞 Support

For support and questions:
- **Email**: raveends70@gmail.com
- **GitHub Issues**: [Create an issue](https://github.com/rav3zster/Trade_swift/issues)
- **Repository**: [Trade Swift](https://github.com/rav3zster/Trade_swift)

## 🔮 Future Enhancements

- [ ] Push notifications
- [ ] Payment gateway integration
- [ ] Advanced filtering and sorting
- [ ] Product reviews and ratings
- [ ] Location-based search
- [ ] Dark mode support
- [ ] Multi-language support
- [ ] Admin dashboard

---

**Built with ❤️ by rav3zster**