# Dine Time App - Complete File Structure

## Project Overview
**Dine Time** is a React Native mobile application built with Expo for restaurant discovery and dining experiences in Lahore, Pakistan.

## Root Directory Structure

```
dine-time-app/
├── 📁 .expo/                    # Expo configuration and cache
│   ├── 📁 types/                # Expo TypeScript definitions
│   ├── 📄 devices.json          # Device configuration
│   └── 📄 README.md             # Expo documentation
├── 📁 .git/                     # Git version control
├── 📁 .kiro/                    # Kiro AI assistant configuration
│   └── 📁 steering/             # AI guidance documents
│       ├── 📄 product.md        # Product overview
│       ├── 📄 structure.md      # Project structure guide
│       └── 📄 tech.md           # Technology stack info
├── 📁 .vscode/                  # VS Code settings
│   ├── 📄 extensions.json       # Recommended extensions
│   └── 📄 settings.json         # Editor settings
├── 📁 app/                      # Main application code (Expo Router)
├── 📁 assets/                   # Static assets (images, icons, colors)
├── 📁 components/               # Reusable React components (empty)
├── 📁 config/                   # Configuration files (Firebase, etc.)
├── 📁 context/                  # React Context providers
├── 📁 node_modules/             # NPM dependencies
├── 📁 store/                    # Data management
├── 📄 .gitignore               # Git ignore rules
├── 📄 app.json                 # Expo app configuration
├── 📄 babel.config.js          # Babel configuration
├── 📄 eslint.config.js         # ESLint configuration
├── 📄 expo-env.d.ts            # Expo TypeScript definitions
├── 📄 FILE_STRUCTURE.md        # This file - complete project structure
├── 📄 FIREBASE_PERMISSIONS_FIX.md  # Firebase setup documentation
├── 📄 global.css               # Global styles
├── 📄 metro.config.js          # Metro bundler configuration
├── 📄 nativewind-env.d.ts      # NativeWind TypeScript definitions
├── 📄 package.json             # NPM package configuration
├── 📄 package-lock.json        # NPM lock file
├── 📄 README.md                # Project documentation
├── 📄 tailwind.config.js       # Tailwind CSS configuration
└── 📄 tsconfig.json            # TypeScript configuration
```

## Detailed Directory Breakdown

### 📁 app/ - Application Routes (Expo Router v6)
```
app/
├── 📁 (auth)/                  # Authentication route group
│   ├── 📄 signin.jsx           # Sign in screen
│   └── 📄 signup.jsx           # Sign up screen
├── 📁 (tabs)/                  # Main app tabs route group
│   ├── 📄 _layout.jsx          # Tab navigation layout
│   ├── 📄 home.jsx             # Home/restaurant discovery
│   ├── 📄 history.jsx          # User booking history
│   └── 📄 profile.jsx          # User profile management
├── 📁 restaurant/              # Restaurant details
│   └── 📄 [id].jsx             # Dynamic restaurant detail page
├── 📄 _layout.jsx              # Root layout with Stack navigation
├── 📄 index.jsx                # Landing/welcome screen
└── 📄 search.jsx               # Restaurant search functionality
```

### 📁 assets/ - Static Assets
```
assets/
├── 📁 images/                  # App images and icons
│   ├── 📄 android-icon-background.png  # Android adaptive icon background
│   ├── 📄 android-icon-foreground.png  # Android adaptive icon foreground
│   ├── 📄 android-icon-monochrome.png  # Android monochrome icon
│   ├── 📄 dinetimelogo.png     # Main app logo
│   ├── 📄 favicon.png          # Web favicon
│   ├── 📄 Frame.png            # UI frame element
│   ├── 📄 home.png             # Home screen image
│   ├── 📄 icon.png             # Main app icon
│   ├── 📄 partial-react-logo.png  # React logo (partial)
│   ├── 📄 react-logo.png       # React logo (1x)
│   ├── 📄 react-logo@2x.png    # React logo (2x)
│   ├── 📄 react-logo@3x.png    # React logo (3x)
│   └── 📄 splash-icon.png      # Splash screen icon
└── 📄 Colors.js                # Centralized color system
```

### 📁 config/ - Configuration Files
```
config/
├── 📄 firebaseConfig.js        # Firebase initialization and exports
├── 📄 firestoreRules.js        # Firestore security rules
├── 📄 firestoreService.js      # Firestore service layer
└── 📄 uploadData.js            # Data upload utilities
```

### 📁 context/ - React Context Providers
```
context/
├── 📄 AppContext.jsx           # Global app state management
└── 📄 AuthContext.jsx          # Authentication state management
```

### 📁 store/ - Data Management
```
store/
└── 📄 restaurants.js           # Restaurant data (Lahore restaurants)
```

### 📁 .kiro/ - AI Assistant Configuration
```
.kiro/
└── 📁 steering/                # AI guidance documents
    ├── 📄 product.md           # Product overview
    ├── 📄 structure.md         # Project structure guide
    └── 📄 tech.md              # Technology stack info
```

## Key Configuration Files

### 📄 package.json - Dependencies
```json
{
  "name": "dine-time-app",
  "main": "expo-router/entry",
  "dependencies": {
    "expo": "~54.0.18",
    "expo-router": "v6",
    "react": "19.1.0",
    "react-native": "0.81.5",
    "firebase": "v12.4.0",
    "nativewind": "v4.2.1",
    "tailwindcss": "v3.4.17",
    "@expo/vector-icons": "latest",
    "formik": "v2.4.6",
    "yup": "v1.7.1"
  }
}
```

### 📄 app.json - Expo Configuration
```json
{
  "expo": {
    "name": "Dine Time",
    "slug": "dine-time-app",
    "platforms": ["ios", "android", "web"],
    "newArchitecture": true,
    "experiments": {
      "reactCompiler": true,
      "typedRoutes": true
    }
  }
}
```

## File Naming Conventions

### Route Files (app/ directory)
- **Screens**: `filename.jsx` (e.g., `home.jsx`, `signin.jsx`)
- **Layouts**: `_layout.jsx` (navigation structure)
- **Dynamic Routes**: `[param].jsx` (e.g., `[id].jsx`)
- **Route Groups**: `(groupname)/` (e.g., `(auth)/`, `(tabs)/`)

### Component Files
- **React Components**: PascalCase with `.jsx` extension
- **Utility Files**: camelCase with `.js` extension
- **Configuration**: camelCase with `.js` extension
- **Types**: camelCase with `.d.ts` extension

### Asset Files
- **Images**: kebab-case with appropriate extension (`.png`, `.jpg`)
- **Icons**: descriptive names with size indicators
- **Logos**: brand name with descriptive suffix

## Technology Stack Integration

### Frontend Framework
- **React Native** (0.81.5) with **Expo** (~54.0.18)
- **Expo Router** (v6) for file-based routing
- **React** (19.1.0) with React Compiler enabled

### Styling & UI
- **NativeWind** (v4.2.1) - Tailwind CSS for React Native
- **Tailwind CSS** (v3.4.17) with custom configuration
- **Expo Vector Icons** with Ionicons
- Custom color system in `assets/Colors.js`

### Backend & Data
- **Firebase** (v12.4.0) for authentication and Firestore
- **AsyncStorage** for local data persistence
- Restaurant data stored in `store/restaurants.js`

### Development Tools
- **TypeScript** (v5.9.2) with strict mode
- **ESLint** with Expo configuration
- **Metro** bundler for React Native
- **Babel** with Expo preset

## Navigation Structure

### Stack Navigation (Root)
```
RootLayout (_layout.jsx)
├── index.jsx (Landing)
├── (auth)/ (Authentication Stack)
├── (tabs)/ (Main App Tabs)
├── search.jsx (Search Screen)
└── restaurant/[id].jsx (Restaurant Details)
```

### Tab Navigation (Main App)
```
TabsLayout ((tabs)/_layout.jsx)
├── home.jsx (Restaurant Discovery)
├── history.jsx (Booking History)
└── profile.jsx (User Profile)
```

### Authentication Flow
```
AuthGroup ((auth)/)
├── signin.jsx (Sign In)
└── signup.jsx (Sign Up)
```

## Data Flow Architecture

### State Management
1. **AuthContext** - User authentication state
2. **AppContext** - Global application state
3. **Local State** - Component-specific state with React hooks

### Data Sources
1. **Firebase Firestore** - User data and bookings
2. **Local Storage** - Restaurant data and cache
3. **AsyncStorage** - Persistent user preferences

### API Integration
- Firebase Authentication for user management
- Firestore for real-time data synchronization
- Local restaurant data for Lahore establishments

## Build and Deployment

### Development Commands
```bash
npm start          # Start Expo development server
npm run android    # Run on Android emulator
npm run ios        # Run on iOS simulator
npm run web        # Run in web browser
npm run lint       # Run ESLint
```

### Platform Targets
- **iOS** (with tablet support)
- **Android** (with adaptive icons and edge-to-edge display)
- **Web** (static output)

## Security and Permissions

### Firebase Security
- Firestore security rules in `config/firestoreRules.js`
- Authentication required for booking operations
- User data isolation and validation

### App Permissions
- Network access for Firebase
- Local storage for caching
- Camera access (future feature)

## Future Scalability

### Modular Architecture
- Separate components directory for reusable UI elements
- Service layer for API abstractions
- Utility functions for common operations

### Feature Extensions
- Push notifications
- Payment integration
- Social features
- Advanced search and filtering
- Restaurant reviews and ratings

---

**Last Updated**: December 28, 2025
**Version**: 1.0.0
**Platform**: React Native with Expo
**Target**: iOS, Android, Web