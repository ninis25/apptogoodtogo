import React, { useMemo } from 'react';
import { FlatList, View, Animated, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Text } from '../components/shared/Text';
import { LogoTGTG } from '../components/icons/LogoTGTG';
const AppLogo = require('../../assets/branding/logo.png');
import { Button } from '../components/ui/Button';
import { colors, spacing, typography, brandGradient } from '../theme/tokens';
import { BasketCard } from '../components/BasketCard';
import { Input } from '../components/ui/Input';
// Avoid TS type resolution issues in this module
const { useNavigation } = require('@react-navigation/native');
import { http } from '../api/http';
import { pickCategoryImage, categories, inferCategoryFromText, generateDemoBaskets } from '../data/demoData';
import { LoaderSkeleton } from '../components/ui/LoaderSkeleton';
// Use require to avoid type issues in lint
const SecureStore: any = require('expo-secure-store');

export type Item = {
  id: number;
  title: string;
  description: string;
  dealPrice: number;
  originalPrice?: number;
  imageUrl?: string;
  pickupWindow?: string;
  stock?: number;
  distanceKm?: number;
  currency: string;
  category?: string;
  image?: string;
  pickupStart?: string;
  merchant: {
    id: number;
    name: string;
    address: string;
    city: string;
    rating?: number;
    image?: string;
  };
};

const ITEM_HEIGHT = 120;

export const HomeListScreen: React.FC = () => {
  const [data, setData] = React.useState<Item[]>([]);
  const [radiusKm, setRadiusKm] = React.useState('5');
  const [maxPrice, setMaxPrice] = React.useState('999');
  const [category, setCategory] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const nav = useNavigation();
  const scrollY = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    (async () => {
      const last = await SecureStore.getItemAsync('filters');
      if (last) {
        try {
          const f = JSON.parse(last);
          if (f.maxPrice) setMaxPrice(String(f.maxPrice));
          if (f.radiusKm) setRadiusKm(String(f.radiusKm));
          if (f.category) setCategory(String(f.category));
        } catch {}
      }
    })();
  }, []);

  const fetchBaskets = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await http.get('/baskets', { params: { maxPrice, category: category || undefined, radiusKm } });
      const apiBaskets = res.data.baskets ?? [];
      const filled = apiBaskets.length >= 10 ? apiBaskets : [...apiBaskets, ...generateDemoBaskets(10 - apiBaskets.length, 10000)];
      setData(filled);
      await SecureStore.setItemAsync('filters', JSON.stringify({ maxPrice, radiusKm, category }));
    } catch (e: any) {
      setError('Erreur lors du chargement des paniers');
    } finally {
      setLoading(false);
    }
  }, [maxPrice, radiusKm, category]);

  React.useEffect(() => {
    fetchBaskets();
  }, [fetchBaskets]);

  const keyExtractor = (item: Item) => String(item.id);
  const getItemLayout = (data: ArrayLike<Item> | null | undefined, index: number) => ({
    length: ITEM_HEIGHT,
    offset: ITEM_HEIGHT * index,
    index,
  });


  const renderItem = ({ item, index }: { item: Item; index: number }) => {
    const opacity = React.useRef(new Animated.Value(0)).current;
    const translateY = React.useRef(new Animated.Value(8)).current;
    const parallax = Animated.multiply(scrollY, 0.02);
    React.useEffect(() => {
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 220, delay: index * 40, useNativeDriver: true }),
        Animated.timing(translateY, { toValue: 0, duration: 220, delay: index * 40, useNativeDriver: true }),
      ]).start();
    }, [index]);
    return (
      <Animated.View style={{ opacity, transform: [{ translateY }] }}>
        <BasketCard
          id={item.id.toString()}
          title={item.title}
          dealPrice={item.dealPrice}
          originalPrice={item.originalPrice ?? item.dealPrice}
          imageUrl={item.image || item.imageUrl || pickCategoryImage(item.category || inferCategoryFromText(item.title + ' ' + item.description))}
          pickupWindow={item.pickupStart ? new Date(item.pickupStart).toLocaleString('fr-FR') : item.pickupWindow}
          category={item.category || inferCategoryFromText(item.title + ' ' + item.description)}
          merchant={item.merchant}
          onPress={() => nav.navigate('ReservationDetails', { id: item.id })}
          // parallax value used by image inside card
          // @ts-ignore — BasketCard accepts optional parallax prop
          parallax={parallax}
        />
      </Animated.View>
    );
  };

  const HEADER_MAX = 140;
  const HEADER_MIN = 72;
  const headerHeight = scrollY.interpolate({
    inputRange: [0, HEADER_MAX - HEADER_MIN],
    outputRange: [HEADER_MAX, HEADER_MIN],
    extrapolate: 'clamp',
  });
  const logoScale = scrollY.interpolate({
    inputRange: [0, HEADER_MAX - HEADER_MIN],
    outputRange: [1, 0.8],
    extrapolate: 'clamp',
  });
  const contentContainerStyle = useMemo(() => ({ paddingVertical: 8, paddingTop: 8 }), []);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Animated.View style={{ position: 'absolute', left: 0, right: 0, top: 0, height: headerHeight, zIndex: 1 }}>
        <LinearGradient
          colors={brandGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ flex: 1, paddingTop: spacing.xl, paddingBottom: spacing.md, paddingHorizontal: spacing.lg, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
            <Animated.View style={{ transform: [{ scale: logoScale }] }}>
              <LogoTGTG size={48} />
            </Animated.View>
            <Text style={{ ...typography.headline, color: colors.onBrand, fontSize: 30 }}>Makly</Text>
          </View>
          <Text style={{ marginTop: spacing.sm, color: colors.onBrand }}>Découvre les paniers près de toi</Text>
          <View style={{ flexDirection: 'row', gap: spacing.md, marginTop: spacing.md }}>
          <Input 
            label="Rayon (km)" 
            value={radiusKm} 
            onChangeText={setRadiusKm} 
            placeholder="Rayon (km)" 
            style={{ backgroundColor: colors.surface }}
          />
          <Input 
            label="Prix max" 
            value={maxPrice} 
            onChangeText={setMaxPrice} 
            placeholder="Prix max" 
            style={{ backgroundColor: colors.surface }}
          />
          </View>
          <View style={{ marginTop: spacing.sm, flexDirection: 'row', gap: spacing.md }}>
          <Input 
            label="Catégorie" 
            value={category}
            onChangeText={setCategory}
            placeholder="catégorie (optionnel)"
            style={{ flex: 1, backgroundColor: colors.surface }}
          />
          <Button title={loading ? 'Chargement...' : 'Filtrer'} onPress={fetchBaskets} accessibilityLabel="Filtrer les paniers" />
          </View>
          {/* Chips de spécialités */}
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.sm }}>
          {categories.map((c) => (
            <Button
              key={c.key}
              title={c.name}
              variant={category === c.key ? 'primary' : 'secondary'}
              onPress={() => setCategory(c.key)}
              accessibilityLabel={`Filtrer par ${c.name}`}
              style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999 }}
            />
          ))}
          </View>
        </LinearGradient>
      </Animated.View>
      <Animated.FlatList
        data={loading ? Array.from({ length: 8 }).map((_, i) => ({ id: -i } as any)) : data}
        keyExtractor={keyExtractor}
        renderItem={loading ? 
          () => (
            <View style={{ flexDirection: 'row', gap: spacing.md, padding: spacing.md, marginHorizontal: spacing.lg, marginVertical: spacing.md }}>
              <LoaderSkeleton height={112} width={112} radius={12} />
              <View style={{ flex: 1, justifyContent: 'center', gap: spacing.sm }}>
                <LoaderSkeleton height={16} width={'80%'} />
                <LoaderSkeleton height={12} width={'60%'} />
                <LoaderSkeleton height={16} width={'40%'} />
              </View>
            </View>
          )
          : renderItem}
        initialNumToRender={8}
        windowSize={10}
        maxToRenderPerBatch={8}
        removeClippedSubviews
        getItemLayout={getItemLayout}
        contentContainerStyle={[contentContainerStyle, { paddingTop: HEADER_MAX + 8 }]}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: false })}
        accessibilityLabel="Liste des paniers disponibles"
      />
    </View>
  );
};


