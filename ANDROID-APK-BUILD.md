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


The INTERSTELLA 3.0 source archive also includes the mission-dialogue line-break fix and a redesigned in-game settings panel with graphics-quality choices and slider values. After uploading the updated `interstella-3.0-source.tar.gz`, check the new Actions run; do not treat the APK as ready until the run succeeds and the APK is tested on an Android device.
