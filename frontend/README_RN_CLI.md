# Home Gym Trainer - React Native CLI

This project has been successfully migrated from Expo to React Native CLI.

## 🚀 Migration Summary

### What Changed:
- ✅ Removed all Expo dependencies (expo, expo-image-picker, @expo/vector-icons, etc.)
- ✅ Added React Native CLI configuration (android/, ios/ folders)
- ✅ Replaced `@expo/vector-icons` with `react-native-vector-icons`
- ✅ Replaced `expo-image-picker` with `react-native-image-picker`
- ✅ Updated package.json with React Native CLI dependencies
- ✅ Added native build configurations for Android and iOS
- ✅ Updated TypeScript configuration for React Native CLI

### New Dependencies:
- `react-native`: 0.76.6
- `react-native-vector-icons`: ^10.2.0
- `react-native-image-picker`: ^7.1.2
- `react-native-gesture-handler`: ^2.20.2
- `react-native-reanimated`: ^3.16.5
- All navigation libraries remain the same

## 📱 Running the App

### Prerequisites:
1. **Node.js** (>= 18)
2. **Android Studio** (for Android development)
3. **Xcode** (for iOS development, macOS only)
4. **JDK 17** (for Android)

### Installation:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies (already done)
npm install

# For iOS only (macOS):
cd ios
pod install
cd ..
```

### Running on Android:

```bash
# Start Metro bundler
npm start

# In a new terminal, run Android
npm run android
```

### Running on iOS (macOS only):

```bash
# Start Metro bundler
npm start

# In a new terminal, run iOS
npm run ios
```

## 🔧 Development Commands

```bash
# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run tests
npm test

# Lint code
npm run lint
```

## 📂 Project Structure

```
frontend/
├── android/          # Android native code
├── ios/             # iOS native code
├── src/             # Source code
│   ├── components/  # Reusable components
│   ├── context/     # React Context providers
│   ├── navigation/  # Navigation configuration
│   ├── screens/     # App screens
│   ├── services/    # API services
│   └── types/       # TypeScript types
├── App.tsx          # Root component
├── index.js         # Entry point
└── package.json     # Dependencies
```

## 🐛 Troubleshooting

### Android Build Issues:

1. **Clean build:**
   ```bash
   cd android
   ./gradlew clean
   cd ..
   ```

2. **Reset Metro cache:**
   ```bash
   npm start -- --reset-cache
   ```

### iOS Build Issues:

1. **Clean pods:**
   ```bash
   cd ios
   rm -rf Pods Podfile.lock
   pod install
   cd ..
   ```

2. **Clean Xcode build:**
   - Open `ios/HomeGymTrainerRN.xcworkspace` in Xcode
   - Product → Clean Build Folder

### Common Issues:

1. **Vector Icons not showing:**
   - For Android: Rebuild the app
   - For iOS: Run `pod install` and rebuild

2. **Metro bundler issues:**
   ```bash
   npm start -- --reset-cache
   ```

3. **Native module errors:**
   ```bash
   # Clear watchman
   watchman watch-del-all
   
   # Clear Metro cache
   npm start -- --reset-cache
   
   # Reinstall dependencies
   rm -rf node_modules
   npm install
   ```

## 🔗 Backend Connection

Make sure the backend is running on `http://localhost:3000` or update the API URL in `src/services/api.ts`.

## 📝 Notes

- The app now runs on React Native CLI instead of Expo Go
- You need Android Studio or Xcode to run the app
- All Expo-specific features have been replaced with React Native equivalents
- The app maintains all original functionality

## 🎯 Next Steps

1. Test the app on both Android and iOS devices
2. Configure app icons and splash screens
3. Set up release builds for production
4. Configure code signing for iOS

## 📚 Resources

- [React Native Documentation](https://reactnative.dev/)
- [React Navigation](https://reactnavigation.org/)
- [React Native Vector Icons](https://github.com/oblador/react-native-vector-icons)
- [React Native Image Picker](https://github.com/react-native-image-picker/react-native-image-picker)
