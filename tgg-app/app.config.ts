import { ConfigContext, ExpoConfig } from '@expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'Makly',
  slug: 'makly',
  scheme: 'makly',
  ios: {
    bundleIdentifier: 'dev.makly.app',
    infoPlist: {
      NSLocationWhenInUseUsageDescription: 'Votre position est utilisée pour afficher les paniers proches.',
      NSUserNotificationsUsageDescription: 'Nous utilisons les notifications pour vous rappeler votre créneau de retrait.',
    },
  },
  android: {
    package: 'dev.makly.app',
    permissions: ['ACCESS_FINE_LOCATION'],
  },
});


