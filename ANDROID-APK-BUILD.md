# INTERSTELLA 3.0 Android build

The Android workflow builds the project in `interstella-3.0-source.tar.gz`.

## Build steps
1. Upload `interstella-3.0-source.tar.gz` to the root of the `android-apk-build` branch.
2. Open the repository's **Actions** tab.
3. Select **INTERSTELLA 3.0 Android APK**.
4. Open the latest successful run and download the `INTERSTELLA-3.0-debug-APK` artifact.
5. Extract the downloaded artifact ZIP to obtain `app-debug.apk`.

The APK is a debug build for device testing, not a signed Play Store release.

Application ID: `com.kimuli.interstella`.

The existing `main` branch is intentionally left unchanged.
