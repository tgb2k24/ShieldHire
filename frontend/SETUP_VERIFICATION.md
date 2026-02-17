# React Native CLI Setup Verification

## ✅ Verification Checklist

Run this checklist to ensure everything is set up correctly:

### 1. **Check Directory Structure**
```bash
cd frontend
ls -la
```

**Expected folders:**
- ✅ android/
- ✅ ios/
- ✅ src/
- ✅ node_modules/
- ✅ assets/

**Expected files:**
- ✅ index.js
- ✅ App.tsx
- ✅ package.json
- ✅ babel.config.js
- ✅ metro.config.js
- ✅ tsconfig.json

### 2. **Verify Dependencies**
```bash
npm list react-native
npm list react-native-vector-icons
npm list react-native-image-picker
```

### 3. **iOS Setup (macOS only)**
```bash
cd ios
pod install
cd ..
```

**Expected output:** Pods should install successfully

### 4. **Android Setup**
```bash
cd android
./gradlew clean
cd ..
```

### 5. **Start Metro Bundler**
```bash
npm start
```

**Expected:** Metro bundler starts without errors

### 6. **Run on Android**
In a new terminal:
```bash
npm run android
```

**Expected:** App builds and launches on Android emulator/device

### 7. **Run on iOS (macOS only)**
In a new terminal:
```bash
npm run ios
```

**Expected:** App builds and launches on iOS simulator

---

## 🐛 Common Setup Issues

### Issue: "Unable to resolve module"
**Solution:**
```bash
npm start -- --reset-cache
```

### Issue: "Android build failed"
**Solution:**
```bash
cd android
./gradlew clean
cd ..
rm -rf node_modules
npm install
npm run android
```

### Issue: "iOS build failed"
**Solution:**
```bash
cd ios
rm -rf Pods Podfile.lock
pod install
cd ..
npm run ios
```

### Issue: "Vector icons not showing"
**Solution:**
- For Android: Rebuild the app
- For iOS: Run `pod install` and rebuild

---

## 📝 Quick Start Commands

### **First Time Setup:**
```bash
# 1. Install dependencies
cd frontend
npm install

# 2. iOS only (macOS)
cd ios
pod install
cd ..

# 3. Start Metro
npm start

# 4. In new terminal - Run Android
npm run android

# OR Run iOS (macOS only)
npm run ios
```

### **Daily Development:**
```bash
# Terminal 1: Metro Bundler
npm start

# Terminal 2: Run app
npm run android  # or npm run ios
```

---

## ✨ Success Indicators

When everything is set up correctly, you should see:

1. ✅ Metro bundler running without errors
2. ✅ App launches on emulator/device
3. ✅ All screens navigate correctly
4. ✅ Icons display properly
5. ✅ Image picker works
6. ✅ API calls to backend succeed

---

## 🎯 Next Steps After Verification

1. Test all app features
2. Configure app icons
3. Set up splash screens
4. Test on physical devices
5. Prepare for production builds
