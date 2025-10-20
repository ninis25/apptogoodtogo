import React from 'react';
import { View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Text } from '../../components/shared/Text';
import { http } from '../../api/http';
// Lazy require to avoid type issues if not installed yet
const z: any = require('zod');

export function PublishScreen() {
  const [title, setTitle] = React.useState('');
  const [items, setItems] = React.useState('');
  const [price, setPrice] = React.useState('');
  const [slot, setSlot] = React.useState('');
  const [stock, setStock] = React.useState('');
  const [currency, setCurrency] = React.useState('MAD');
  const [category, setCategory] = React.useState('plat_principal');
  const [loading, setLoading] = React.useState(false);
  const [status, setStatus] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [imageUri, setImageUri] = React.useState<string | null>(null);

  const schema = z.object({
    title: z.string().min(3),
    price: z.number().positive(),
    stock: z.number().int().min(1).max(999).optional(),
    slot: z.string().optional(),
    currency: z.string().min(3),
    category: z.string().optional(),
    items: z.string().optional(),
  });

  async function onSubmit() {
    setStatus(null);
    setError(null);
    try {
      const parsed = schema.parse({ title, price: Number(price), stock: stock ? Number(stock) : undefined, slot, currency, category, items });
      setLoading(true);
      const res = await http.post('/baskets', parsed);
      setStatus('Panier créé avec succès !');
      setTitle(''); setItems(''); setPrice(''); setSlot(''); setStock('');
    } catch (e: any) {
      setError('Vérifiez les champs et réessayez');
    } finally {
      setLoading(false);
    }
  }

  async function onPickImage() {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) return;
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.7 });
    if (!result.canceled && result.assets?.[0]?.uri) {
      setImageUri(result.assets[0].uri);
    }
  }

  return (
    <View style={{ padding: 16, gap: 16 }}>
      <Text weight="bold" style={{ fontSize: 20, marginBottom: 16 }}>Publier un panier</Text>
      <Input 
        label="Titre du panier" 
        value={title} 
        onChangeText={setTitle} 
        placeholder="Ex: Panier du jour" 
      />
      <Input 
        label="Articles (séparés par des virgules)" 
        value={items} 
        onChangeText={setItems} 
        placeholder="Ex: Sandwich, Boisson, Dessert" 
      />
      <Input 
        label="Prix (MAD)" 
        value={price} 
        onChangeText={setPrice} 
        placeholder="29" 
        keyboardType="decimal-pad" 
      />
      <Input 
        label="Créneau de retrait (ISO)" 
        value={slot} 
        onChangeText={setSlot} 
        placeholder="Ex: 2025-10-05T18:00:00.000Z" 
      />
      <Input 
        label="Stock disponible" 
        value={stock} 
        onChangeText={setStock} 
        placeholder="5" 
        keyboardType="number-pad" 
      />
      <Input 
        label="Devise" 
        value={currency} 
        onChangeText={setCurrency} 
        placeholder="MAD" 
      />
      <Input 
        label="Catégorie" 
        value={category} 
        onChangeText={setCategory} 
        placeholder="plat_principal" 
      />
      <Button onPress={onPickImage} title={imageUri ? 'Changer l’image' : 'Choisir une image'} />
      <Button onPress={onSubmit} title={loading ? 'Publication...' : 'Publier le panier'} disabled={loading} />
      {status && <Text style={{ color: '#27ae60' }}>{status}</Text>}
      {error && <Text style={{ color: '#E5484D' }}>{error}</Text>}
    </View>
  );
}
