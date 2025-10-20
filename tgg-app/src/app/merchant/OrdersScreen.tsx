import React from 'react';
import { View } from 'react-native';
import { Text } from '../../components/shared/Text';
import { http } from '../../api/http';
import { Badge } from '../../components/ui/Badge';
import { ListItem } from '../../components/ui/ListItem';
import { Separator } from '../../components/ui/Separator';

export function OrdersScreen() {
  const [orders, setOrders] = React.useState<Array<{ id: number; customer: string; picked_up: boolean; basketTitle: string; amount: number }>>([]);
  const [status, setStatus] = React.useState<'paid' | 'picked_up'>('paid');
  const [refreshing, setRefreshing] = React.useState(false);

  const fetchOrders = React.useCallback(async () => {
    setRefreshing(true);
    try {
      const res = await http.get('/orders', { params: { status } });
      setOrders(res.data || []);
    } catch {} finally {
      setRefreshing(false);
    }
  }, [status]);

  React.useEffect(() => { fetchOrders(); }, [fetchOrders]);

  return (
    <View style={{ padding: 16 }}>
      <Text weight="bold" style={{ fontSize: 20, marginBottom: 16 }}>Commandes du jour</Text>
      <View style={{ flexDirection: 'row', gap: 8, marginBottom: 12 }}>
        <Badge label="Payées" color={status === 'paid' ? 'info' : 'default'} />
        <Badge label="Retirées" color={status === 'picked_up' ? 'info' : 'default'} />
      </View>
      {orders.length === 0 ? (
        <Text style={{ color: '#7f8c8d', textAlign: 'center', marginTop: 32 }}>
          Aucune commande
        </Text>
      ) : (
        orders.map((o, idx) => (
          <View key={o.id}>
            <ListItem title={`${o.customer} • ${o.basketTitle}`} subtitle={`${o.amount} MAD`} right={<Badge label={o.picked_up ? 'picked_up' : 'paid'} color={o.picked_up ? 'success' : 'warning'} />} />
            {idx < orders.length - 1 ? <Separator /> : null}
          </View>
        ))
      )}
    </View>
  );
}
