import React from 'react';
import { View } from 'react-native';
import { Text } from '../../components/shared/Text';
import { Button } from '../../components/ui/Button';
import { BarCodeScanner } from 'expo-barcode-scanner';
import * as Haptics from 'expo-haptics';
import { http } from '../../api/http';
import { analytics } from '../../lib/analytics';

export function ScanScreen() {
  const [message, setMessage] = React.useState<string | null>(null);
  const [hasPermission, setHasPermission] = React.useState<boolean | null>(null);
  const [scanning, setScanning] = React.useState(false);

  React.useEffect(() => {
    (async () => {
      const { status } = await BarCodeScanner.requestPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const onBarCodeScanned = async ({ data }: { data: string }) => {
    if (scanning) return;
    setScanning(true);
    try {
      const [payload, sig] = data.split('.');
      if (!payload || !sig) throw new Error('Invalid QR');
      const res = await http.post('/pickup/validate', { payload, sig });
      if (res.data?.status === 'ok') {
        setMessage('Success');
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        analytics.track('view_basket', { action: 'pickup_validated', id: res.data?.id });
      } else if (res.data?.status === 'already_picked_up') {
        setMessage('Déjà retiré');
      } else {
        setMessage('QR invalide');
      }
    } catch (e) {
      setMessage('Erreur de validation');
    } finally {
      setTimeout(() => { setMessage(null); setScanning(false); }, 1500);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={{ padding: 16, backgroundColor: '#27ae60' }}>
        <Text weight="bold" style={{ color: '#fff', fontSize: 18, textAlign: 'center' }}>
          Scanner QR Code
        </Text>
        <Text style={{ color: '#ecf0f1', textAlign: 'center', marginTop: 4 }}>
          Scannez le QR code du client pour valider le retrait
        </Text>
      </View>
      
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32 }}>
        {hasPermission === false ? (
          <Text>Permission caméra refusée</Text>
        ) : (
          <View style={{ width: 240, height: 240, overflow: 'hidden', borderRadius: 12 }}>
            <BarCodeScanner onBarCodeScanned={onBarCodeScanned} style={{ width: 240, height: 240 }} />
          </View>
        )}
      </View>

      {message && (
        <View style={{ 
          position: 'absolute', 
          top: '50%', 
          left: 16, 
          right: 16, 
          backgroundColor: message === 'Success' ? '#27ae60' : '#e74c3c',
          padding: 16,
          borderRadius: 8,
          alignItems: 'center'
        }}>
          <Text style={{ color: '#fff', fontSize: 16, fontWeight: 'bold' }}>
            {message === 'Success' ? '✅ Retrait validé !' : '❌ QR Code invalide'}
          </Text>
        </View>
      )}
      
      <View style={{ padding: 16 }}>
        <Button title={scanning ? 'Analyse...' : 'Saisir manuellement'} onPress={() => setMessage('Saisie manuelle non implémentée')} />
      </View>
    </View>
  );
}
