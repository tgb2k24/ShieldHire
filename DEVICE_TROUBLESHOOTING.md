# Troubleshooting Guide: App Not Starting on Physical Device

## Issues Fixed So Far

### 1. ✅ Fixed Gradle Configuration Error
**File**: `frontend/android/settings.gradle`
- Fixed corrupted arrow operator syntax
- This was preventing Gradle from building the app

### 2. ✅ Added Missing Android Permissions  
**File**: `frontend/android/app/src/main/AndroidManifest.xml`
- Added CAMERA permission (required for image picker)
- Added READ_EXTERNAL_STORAGE permission
- Added WRITE_EXTERNAL_STORAGE permission
- Added ACCESS_NETWORK_STATE permission

### 3. ✅ Configured Network Security
**File**: `frontend/android/app/src/main/res/xml/network_security_config.xml` (created)
- Allows HTTP traffic to Metro bundler
- Configured for localhost and your local IP (10.229.173.154)
- Updated AndroidManifest to reference this configuration

### 4. ✅ Device Connection Verified
- Device ID: `10BC9F1ME6000D3`
- Model: I2202
- Status: Connected and ready

## Current Issue

The Gradle build is failing, but the error output is being truncated in PowerShell, making it difficult to see the exact error.

## Manual Build Steps to Try

### Option 1: Build Using Android Studio (RECOMMENDED)
1. Open Android Studio
2. Click "Open an Existing Project"
3. Navigate to: `d:\.React\HomeGymTrainer\frontend\android`
4. Wait for Gradle sync to complete
5. Check the "Build" output window for any errors
6. If successful, click Run ▶️ and select your device

### Option 2: Build from Command Prompt (Not PowerShell)
1. Open **Command Prompt** (cmd.exe) - NOT PowerShell
2. Run these commands:
   ```cmd
   cd d:\.React\HomeGymTrainer\frontend\android
   gradlew.bat clean
   gradlew.bat assembleDebug
   ```
3. If successful, the APK will be at:
   `app\build\outputs\apk\debug\app-debug.apk`
4. Install manually:
   ```cmd
   adb -s 10BC9F1ME6000D3 install app\build\outputs\apk\debug\app-debug.apk
   ```

### Option 3: Use React Native CLI from Command Prompt
1. Open **Command Prompt** (cmd.exe)
2. Run:
   ```cmd
   cd d:\.React\HomeGymTrainer\frontend
   npx react-native run-android --active-arch-only
   ```

## What to Check if Build Still Fails

### 1. Check Java Version
```cmd
java -version
```
Should show Java 17 (which you have ✅)

### 2. Check Android SDK
```cmd
echo %ANDROID_HOME%
```
Should show: `C:\Users\anime\AppData\Local\Android\Sdk` (which you have ✅)

### 3. Check Gradle Daemon
Sometimes the Gradle daemon gets stuck:
```cmd
cd d:\.React\HomeGymTrainer\frontend\android
gradlew.bat --stop
gradlew.bat assembleDebug
```

### 4. Clear Gradle Cache
```cmd
cd d:\.React\HomeGymTrainer\frontend\android
rmdir /s /q .gradle
rmdir /s /q app\build
gradlew.bat assembleDebug
```

### 5. Check for Port Conflicts
Make sure Metro bundler is running (it is ✅):
- Backend: http://localhost:3000
- Metro: http://localhost:8081

## Metro Bundler Connection

Once the app is installed, it needs to connect to Metro bundler on your PC.

### On Your Physical Device:
1. Shake the device to open the React Native dev menu
2. Tap "Settings"
3. Tap "Debug server host & port for device"
4. Enter: `10.229.173.154:8081`
5. Go back and tap "Reload"

## Common Errors and Solutions

### Error: "Unable to load script"
**Solution**: Configure Metro bundler IP (see above)

### Error: "Could not connect to development server"
**Solution**:
1. Make sure your phone and PC are on the same WiFi network
2. Check Windows Firewall isn't blocking port 8081
3. Try: `npx react-native start --reset-cache`

### Error: "App keeps crashing"
**Solution**: Check logcat for errors:
```cmd
adb -s 10BC9F1ME6000D3 logcat *:E
```

## Next Steps

1. **Try Option 1** (Android Studio) - This will give you the clearest error messages
2. If you see any specific error in Android Studio, share it
3. Once the app builds successfully, configure the Metro bundler connection

## Files Modified

- ✅ `frontend/android/settings.gradle` - Fixed syntax error
- ✅ `frontend/android/app/src/main/AndroidManifest.xml` - Added permissions and network config
- ✅ `frontend/android/app/src/main/res/xml/network_security_config.xml` - Created for HTTP support

## Your Environment (Verified ✅)

- ✅ Node.js installed
- ✅ Java 17 installed
- ✅ Android SDK installed
- ✅ ADB working
- ✅ Device connected
- ✅ Metro bundler running
- ✅ Backend server running

The main remaining issue is getting a clear view of the Gradle build error. Using Android Studio or Command Prompt (not PowerShell) should help reveal the actual error.
