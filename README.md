# Peachstream-TV

TV-first clients for Android TV / Google TV, Amazon Fire TV, Samsung Tizen and LG webOS.

- `apps/android-tv`: Expo / React Native Android TV application (APK/AAB).
- `apps/smart-tv-web`: React Native Web interface for Tizen WGT and webOS IPK packaging.
- `packages/core`: shared media types and catalog API contract.

Content categories are Movies, TV Shows, Anime and Live TV. No audio player or music library is included.

## Setup

```sh
npm install
npm run web:tv
npm run build:web:tv
```

Android: `cd apps/android-tv && npx expo prebuild --platform android`; then build `apps/android-tv/android` with Gradle.

Set `EXPO_PUBLIC_API_BASE_URL` / `VITE_API_BASE_URL` to the authorized PeachStream API. The scaffold expects `/api/tv/catalog?type=movie|tv|anime|live` returning `{items: []}`. The endpoint must be implemented or adapted to your existing backend.

Tizen and webOS packages require their vendor SDK/CLI tools, platform manifests and developer signing certificates. See [docs/TV-PLATFORMS.md](docs/TV-PLATFORMS.md).

**Status:** initial project scaffold only. Playback/DRM, real API integration, vendor manifests, remote navigation polish, device testing and signed release packages remain to be implemented. No APK/WGT/IPK binaries have been built or certified yet.
