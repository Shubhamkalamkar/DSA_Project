# Building a Signed Release AAB for Google Play Store

Google Play Store requires a **signed Android App Bundle (`.aab`)**, not a debug `.apk`.

## Step 1: Generate an Upload Keystore (Run Once & Back Up Safely!)

Run from `d:\Projects\DSA_Project\android`:

```powershell
& "C:\Program Files\Android\Android Studio\jbr\bin\keytool.exe" -genkey -v `
  -keystore app\algovista-upload-key.jks `
  -keyalg RSA -keysize 2048 -validity 10000 `
  -alias algovista-upload
```

> **CRITICAL:** Back up `algovista-upload-key.jks` and its passwords safely (NEVER commit the `.jks` file or passwords to Git!).

## Step 2: Configure Release Signing (`android/keystore.properties`)

Create `android/keystore.properties` (already ignored or add to `.gitignore`):

```properties
storePassword=YOUR_KEYSTORE_PASSWORD
keyPassword=YOUR_KEY_PASSWORD
keyAlias=algovista-upload
storeFile=algovista-upload-key.jks
```

And wire `signingConfigs.release` inside `android/app/build.gradle`:

```groovy
def keystorePropertiesFile = rootProject.file("keystore.properties")
def keystoreProperties = new Properties()
if (keystorePropertiesFile.exists()) {
    keystoreProperties.load(new FileInputStream(keystorePropertiesFile))
}
```

## Step 3: Bump `versionCode` & Build `.aab`

Before every Play Store upload:
1. Increment `versionCode` and `versionName` in `android/app/build.gradle`.
2. Build web + sync Capacitor + package signed AAB:

```powershell
npm.cmd run build
npx.cmd cap sync android
Set-Location android
$env:JAVA_HOME = 'C:\Program Files\Android\Android Studio\jbr'
.\gradlew.bat bundleRelease --no-daemon
```

Output bundle location:
`android/app/build/outputs/bundle/release/app-release.aab`
