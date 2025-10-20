import React from 'react';
import { View } from 'react-native';
import { Button } from '../components/shared/Button';
import { Text } from '../components/shared/Text';

const CONSENT_KEY = 'analytics_consent';

export async function loadConsent(): Promise<boolean> {
  try {
    // const v = await SecureStore.getItemAsync(CONSENT_KEY);
    // return v === 'true';
    return true; // Pour la démo, on accepte toujours
  } catch {
    return true;
  }
}

export const ConsentScreen: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const accept = async () => {
    onDone();
  };
  const decline = async () => {
    onDone();
  };
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 16 }}>
      <Text weight="bold" style={{ fontSize: 18 }}>Consentement Analytics</Text>
      <Text>Acceptez-vous l’envoi d’analytics anonymisés pour améliorer l’app ?</Text>
      <Button title="Accepter" onPress={accept} />
      <Button title="Refuser" onPress={decline} />
    </View>
  );
};


