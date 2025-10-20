import React from 'react';
import { View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { brandGradient, colors, spacing, typography } from '../theme/tokens';
import { Text } from '../components/shared/Text';
import { EmptyState } from '../components/ui/EmptyState';
import { ListItem } from '../components/ui/ListItem';
import { Separator } from '../components/ui/Separator';
import { env } from '../constants/env';
import { cancelReservationReminder, scheduleReservationReminder, updateReservationReminder } from '../lib/notifications';
import { http } from '../api/http';
import { Badge } from '../components/ui/Badge';

export function ReservationsScreen() {
  const [reservations, setReservations] = React.useState<Array<{ id: string; status: string; qr?: string; pickupStart?: string }>>([]);
  const reminderIdsRef = React.useRef<Record<string, string | undefined>>({});

  React.useEffect(() => {
    (async () => {
      try {
        const res = await http.get('/reservations/customer');
        setReservations(res.data.reservations || []);
      } catch {}
    })();
  }, []);

  React.useEffect(() => {
    const offsetMs = env.EXPO_PUBLIC_REMINDER_OFFSET_MIN * 60 * 1000;
    reservations.forEach(async (r) => {
      const existing = reminderIdsRef.current[r.id];
      if (r.status !== 'paid' || !r.pickupStart) {
        if (existing) {
          await cancelReservationReminder(existing);
          reminderIdsRef.current[r.id] = undefined;
        }
        return;
      }
      const trigger = new Date(new Date(r.pickupStart).getTime() - offsetMs);
      if (!existing) {
        const id = await scheduleReservationReminder({ reservationId: r.id, title: 'Rappel de retrait', body: 'Votre créneau de retrait approche', triggerDate: trigger });
        reminderIdsRef.current[r.id] = id;
      } else {
        const id = await updateReservationReminder(existing, { reservationId: r.id, title: 'Rappel de retrait', body: 'Votre créneau de retrait approche', triggerDate: trigger });
        reminderIdsRef.current[r.id] = id;
      }
    });
  }, [reservations]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <LinearGradient colors={brandGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ paddingTop: spacing.xl, paddingBottom: spacing.lg, paddingHorizontal: spacing.lg, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 }}>
        <Text weight="bold" style={{ ...typography.title, color: colors.onBrand }}>Mes réservations</Text>
      </LinearGradient>
      <View style={{ padding: spacing.lg }}>
      {reservations.length === 0 ? (
        <EmptyState title="Aucune réservation" subtitle="Vos réservations confirmées apparaîtront ici" />
      ) : (
        reservations.map((r, idx) => (
          <View key={r.id}>
            <ListItem title={`#${r.id} - ${r.status}`} subtitle={r.pickupStart ? new Date(r.pickupStart).toLocaleString('fr-FR') : undefined} right={<Badge label={r.status} color={r.status === 'paid' ? 'success' : r.status === 'pending' ? 'warning' : 'info'} />} />
            {r.qr ? <Text>QR: {r.qr}</Text> : null}
            {idx < reservations.length - 1 ? <Separator /> : null}
          </View>
        ))
      )}
      </View>
    </View>
  );
}

/**
 * 
 * 
 * */


