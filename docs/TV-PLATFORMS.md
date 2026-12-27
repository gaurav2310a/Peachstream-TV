# TV platform packaging

## Android TV / Google TV / Fire TV
Run `npm install`, then `cd apps/android-tv && npx expo prebuild --platform android`, then build `./gradlew assembleRelease`. Add Android TV launcher intent/category, TV banner and Leanback metadata before store submission. Fire TV uses the Android APK; keep Google Play Services optional.

## Samsung Tizen
Install Tizen Studio, create a TV certificate profile, add a TV-profile `config.xml` and required privileges, then package the web build as WGT with `tizen package -t wgt`. Signed distribution requires your Tizen developer certificate.

## LG webOS
Install webOS TV CLI, add a valid `appinfo.json`, then run `ares-package dist`. Install/test with `ares-install` and a TV in developer mode.

## Playback and DRM
This scaffold does not assume a universal DRM stack. Android should use Media3/ExoPlayer with the relevant DRM configuration. Tizen and webOS require their own supported playback and DRM integrations. Supply authorized HLS/DASH URLs and license endpoints from your backend; do not embed provider credentials in the client.

## Current state
Initial UI and multi-platform project structure only. API contract, playback/DRM, platform manifests, signing profiles, app icons/banners and physical-device certification remain to be completed. No release binaries have been built yet.
