import React from 'react';
import { View } from 'react-native';
// barcode-scanner only used for types elsewhere
import { Text } from '../components/shared/Text';
const { useRoute } = require('@react-navigation/native');
import QRCode from 'react-native-qrcode-svg';

export const ConfirmationScreen: React.FC = () => {
  const route = useRoute();
  const qr = route.params?.qr as string | undefined;
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <Text accessibilityRole="header" weight="bold" style={{ fontSize: 20 }}>
        Paiement confirmé
      </Text>
      <Text>Votre QR code est prêt pour le retrait.</Text>
      {qr && (
        <View accessibilityLabel="qr-code" style={{ marginTop: 24 }}>
          <QRCode value={qr} size={220} />
          <Text style={{ marginTop: 12, textAlign: 'center' }}>Présentez ce QR au marchand</Text>
        </View>
      )}
    </View>
  );
};

export default ConfirmationScreen;


