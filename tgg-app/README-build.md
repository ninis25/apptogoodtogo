# Build & Release

## Prerequisites
- Expo account and EAS CLI (`npm i -g eas-cli`)
- Configure env variables:
  - `EXPO_PUBLIC_SENTRY_DSN` (optional)

## App identifiers
- iOS bundleIdentifier: `dev.makly.app`
- Android package: `dev.makly.app`

## Build commands
- Development client:
```bash
eas build -p ios --profile development

eas build -p android --profile development
```
- Preview (internal distribution):
```bash
eas build -p ios --profile preview

eas build -p android --profile preview
```
- Production:
```bash
eas build -p ios --profile production

eas build -p android --profile production
```

## Notes
- Location permission and notifications strings are defined in `app.config.ts`.
- Ensure push notifications are configured in Expo if using remote push (local reminders work offline).
