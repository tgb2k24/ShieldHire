# 🚀 Quick Start Guide - Home Gym Trainer

## ✨ Single Command to Start Everything!

You can now start both **backend** and **frontend** with a single command!

---

## 📋 Available Commands

### **1. Start Backend + Metro Bundler (Recommended)**
```bash
cd d:\.React\HomeGymTrainer
npm start
```

This will start:
- ✅ **Backend API** on `http://localhost:3000`
- ✅ **Metro Bundler** for React Native

**Output will be color-coded:**
- 🔵 **BACKEND** - Backend server logs
- 🟣 **METRO** - Metro bundler logs

---

### **2. Start Everything + Run Android**
```bash
cd d:\.React\HomeGymTrainer
npm run android
```

This will start:
- ✅ **Backend API** on `http://localhost:3000`
- ✅ **Metro Bundler** for React Native
- ✅ **Android App** build and launch

**Output will be color-coded:**
- 🔵 **BACKEND** - Backend server logs
- 🟣 **METRO** - Metro bundler logs
- 🟢 **ANDROID** - Android build logs

---

### **3. Start Everything + Run iOS (macOS only)**
```bash
cd d:\.React\HomeGymTrainer
npm run ios
```

This will start:
- ✅ **Backend API** on `http://localhost:3000`
- ✅ **Metro Bundler** for React Native
- ✅ **iOS App** build and launch

**Output will be color-coded:**
- 🔵 **BACKEND** - Backend server logs
- 🟣 **METRO** - Metro bundler logs
- 🔵 **IOS** - iOS build logs

---

## 🎯 Recommended Workflow

### **First Time Setup:**
```bash
# 1. Navigate to project root
cd d:\.React\HomeGymTrainer

# 2. Install all dependencies
npm run install:all

# 3. For iOS only (macOS): Install pods
cd frontend/ios
pod install
cd ../..
```

### **Daily Development:**

**Option A: Manual Control (2 terminals)**
```bash
# Terminal 1: Start backend + Metro
npm start

# Terminal 2: Run the app
npm run android:build
# OR
npm run ios:build
```

**Option B: All-in-One (1 terminal)**
```bash
# Start everything at once
npm run android
# OR
npm run ios
```

---

## 🛑 Stop All Servers

To stop all running Node processes:
```bash
npm run stop
```

Or press `Ctrl+C` in the terminal where you ran `npm start`

---

## 📱 Individual Commands

If you prefer to run things separately:

### **Backend Only:**
```bash
cd backend
npm run dev
```

### **Frontend Metro Only:**
```bash
cd frontend
npm start
```

### **Android Build Only:**
```bash
cd frontend
npm run android
```

### **iOS Build Only (macOS):**
```bash
cd frontend
npm run ios
```

---

## 🔍 Troubleshooting

### **Port Already in Use:**
If you see "Port 3000 already in use":
```bash
# Stop all Node processes
npm run stop

# Then start again
npm start
```

### **Metro Bundler Issues:**
```bash
# Reset Metro cache
cd frontend
npm start -- --reset-cache
```

### **Android Build Fails:**
```bash
cd frontend/android
./gradlew clean
cd ../..
npm run android
```

### **iOS Build Fails (macOS):**
```bash
cd frontend/ios
rm -rf Pods Podfile.lock
pod install
cd ../..
npm run ios
```

---

## 📊 What Each Command Does

| Command | Backend | Metro | Android | iOS |
|---------|---------|-------|---------|-----|
| `npm start` | ✅ | ✅ | ❌ | ❌ |
| `npm run android` | ✅ | ✅ | ✅ | ❌ |
| `npm run ios` | ✅ | ✅ | ❌ | ✅ |
| `npm run dev` | ✅ | ✅ | ❌ | ❌ |

---

## ✅ Success Indicators

When everything is running correctly, you should see:

1. **Backend:**
   ```
   [BACKEND] Server running on port 3000
   [BACKEND] Database connected
   ```

2. **Metro:**
   ```
   [METRO] Metro waiting on exp://192.168.x.x:8081
   [METRO] Scan the QR code above with Expo Go
   ```

3. **App:**
   - App launches on emulator/device
   - No red error screens
   - API calls work

---

## 🎨 Color-Coded Output

The terminal output is color-coded for easy identification:

- **🔵 BACKEND** - Blue background
- **🟣 METRO** - Magenta background
- **🟢 ANDROID** - Green background
- **🔵 IOS** - Cyan background

This makes it easy to see which service is logging what!

---

## 🚀 Quick Reference

**Most Common Commands:**

```bash
# Start development (backend + Metro)
npm start

# Run on Android (starts everything)
npm run android

# Run on iOS (starts everything) - macOS only
npm run ios

# Stop all servers
npm run stop
```

---

## 💡 Pro Tips

1. **Keep one terminal open** with `npm start` running
2. **Use a second terminal** for other commands if needed
3. **Watch the color-coded logs** to see what's happening
4. **Press Ctrl+C once** to stop all processes gracefully

---

**Happy Coding! 🎉**
