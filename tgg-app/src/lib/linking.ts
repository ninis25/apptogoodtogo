import * as Linking from 'expo-linking';
import { Linking } from 'react-native';

export const prefixes = ['makly://', 'exp://'];

export function openReservationDetails(id: string) {
  const url = Linking.createURL(`reservation/${id}`);
  return Linking.openURL(url);
}

export function openReservationDeepLink(id: string) {
  const url = `makly://reservation/${encodeURIComponent(id)}`;
  Linking.openURL(url);
}

export function parseReservationDeepLink(url: string): string | null {
  const parsed = Linking.parse(url);
  const path = parsed?.path ?? '';
  const segments = path.split('/');
  if (segments[0] === 'reservation' && segments[1]) return segments[1];
  return null;
}


