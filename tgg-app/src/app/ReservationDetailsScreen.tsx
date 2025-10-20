import React from 'react';
import { View } from 'react-native';
import { Text } from '../components/shared/Text';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useNavigation, useRoute } from '@react-navigation/native';
import { http } from '../api/http';
import { analytics } from '../lib/analytics';

export function ReservationDetailsScreen() {
  const route = useRoute<any>();
  const nav = useNavigation<any>();
  const basketId = route.params?.id as string;
  const [status, setStatus] = React.useState<string | null>(null);
  const [clientSecret, setClientSecret] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function reserveAndPay() {
    setLoading(true);
    setError(null);
    try {
      setStatus('Initialisation paiement...');
      const reservation = await http.post('/reservations', { basketId: Number(basketId) });
      analytics.track('create_reservation', { basketId });
      const reservationId = reservation.data.id;
      const intent = await http.post('/payments/intent', { reservationId });
      setClientSecret(intent.data.clientSecret);
      setStatus('Confirmation du paiement...');
      // Mock pay success
      await new Promise(r => setTimeout(r, 800));
      const checkout = await http.post('/reservations/checkout', { reservationId });
      analytics.track('payment_success', { reservationId });
      setStatus('Paiement réussi !');
      nav.navigate('Confirmation', { qr: checkout.data.qr });
    } catch (e: any) {
      setError('Erreur lors de la réservation/paiement');
      setStatus('Erreur de paiement');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={{ padding: 16, gap: 16 }}>
      <Text weight="bold" style={{ fontSize: 20 }}>Réservation du panier #{basketId}</Text>
      <Text>Prix : 29 MAD</Text>
      <Text>Mode de paiement : Carte bancaire (démo)</Text>
      <View style={{ 
        backgroundColor: '#f8f9fa', 
        padding: 16, 
        borderRadius: 8, 
        borderWidth: 1, 
        borderColor: '#e1e8ed' 
      }}>
        <Text style={{ color: '#6c757d', fontSize: 14 }}>
          💳 Pour la démo, le paiement sera simulé automatiquement
        </Text>
      </View>
      <Button title={loading ? 'Traitement...' : 'Réserver et payer'} onPress={reserveAndPay} disabled={loading} />
      {status && (
        <View style={{ 
          backgroundColor: status.includes('Erreur') ? '#f8d7da' : '#d4edda',
          padding: 12,
          borderRadius: 8,
          borderWidth: 1,
          borderColor: status.includes('Erreur') ? '#f5c6cb' : '#c3e6cb'
        }}>
          <Text style={{ 
            color: status.includes('Erreur') ? '#721c24' : '#155724',
            textAlign: 'center'
          }}>
            {status}
          </Text>
        </View>
      )}
      {error && (
        <Text style={{ color: '#E5484D' }}>{error}</Text>
      )}
    </View>
  );
}
