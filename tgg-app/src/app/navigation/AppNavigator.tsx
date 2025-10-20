import React from 'react';
import { NavigationContainer, LinkingOptions } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useColorScheme, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { tokens } from '../../theme/tokens';
import { Text } from '../../components/shared/Text';
import { HomeListScreen } from '../HomeListScreen';
import { AuthProvider } from '../../contexts/AuthContext';
import { useAuth } from '../../contexts/AuthContext';
import { LoginScreen } from '../auth/LoginScreen';
import { RegisterScreen } from '../auth/RegisterScreen';
import { PublishScreen } from '../merchant/PublishScreen';
import { AddRestaurantScreen } from '../merchant/AddRestaurantScreen';
import { OrdersScreen } from '../merchant/OrdersScreen';
import { ScanScreen } from '../merchant/ScanScreen';
import { ReservationDetailsScreen } from '../ReservationDetailsScreen';
import { ConfirmationScreen } from '../ConfirmationScreen';
import { GalleryScreen } from '../GalleryScreen';
import { ProfileScreen as ProfileScreenComponent } from '../ProfileScreen';

const FilterContext = React.createContext<{ radiusKm: string; maxPrice: string; setRadiusKm: (v: string) => void; setMaxPrice: (v: string) => void } | null>(null);

function FiltersProvider({ children }: { children: React.ReactNode }) {
  const [radiusKm, setRadiusKm] = React.useState('5');
  const [maxPrice, setMaxPrice] = React.useState('999');
  const value = React.useMemo(() => ({ radiusKm, maxPrice, setRadiusKm, setMaxPrice }), [radiusKm, maxPrice]);
  return <FilterContext.Provider value={value}>{children}</FilterContext.Provider>;
}

function useFilters() {
  const ctx = React.useContext(FilterContext);
  if (!ctx) throw new Error('useFilters must be used within FiltersProvider');
  return ctx;
}

function HomeMapScreen() {
  const { radiusKm, maxPrice, setRadiusKm, setMaxPrice } = useFilters();
  return (
    <>
      <Text>Map</Text>
      <Text>Rayon: {radiusKm} km | Prix max: {maxPrice}</Text>
      <Text onPress={() => setRadiusKm(String(Number(radiusKm) + 1))}>+ Rayon</Text>
      <Text onPress={() => setMaxPrice(String(Number(maxPrice) + 5))}>+ Prix</Text>
    </>
  );
}

const ReservationsScreen = () => <Text>Reservations</Text>;
const ProfileScreen = () => {
  const { role, setRole } = useAuth();
  return (
    <>
      <Text>Profile ({role})</Text>
      <Text onPress={() => setRole(role === 'customer' ? 'merchant' : 'customer')}>Switch role</Text>
    </>
  );
};

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Tabs: undefined;
  ReservationDetails: { id: string };
  Confirmation: { qr: string };
};

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator<RootStackParamList>();

function CustomerTabs() {
  const scheme = useColorScheme();
  const t = scheme === 'dark' ? tokens.dark : tokens.light;
  return (
    <FiltersProvider>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: t.colors.brand,
          tabBarInactiveTintColor: t.colors.textMuted,
          tabBarStyle: {
            backgroundColor: t.colors.surface,
            borderTopColor: t.colors.border,
            height: 58,
          },
          tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
        }}
      >
        <Tab.Screen name="List" component={HomeListScreen} options={{ tabBarIcon: ({ color, size }) => <Ionicons name="list" color={color} size={size} /> }} />
        <Tab.Screen name="Map" component={HomeMapScreen} options={{ tabBarIcon: ({ color, size }) => <Ionicons name="map" color={color} size={size} /> }} />
        <Tab.Screen name="Reservations" component={ReservationsScreen} options={{ tabBarIcon: ({ color, size }) => <Ionicons name="bookmark" color={color} size={size} /> }} />
        <Tab.Screen name="Gallery" component={GalleryScreen} options={{ tabBarIcon: ({ color, size }) => <Ionicons name="images" color={color} size={size} /> }} />
        <Tab.Screen name="Profile" component={ProfileScreenComponent} options={{ tabBarIcon: ({ color, size }) => <Ionicons name="person" color={color} size={size} /> }} />
      </Tab.Navigator>
    </FiltersProvider>
  );
}

function MerchantTabs() {
  const scheme = useColorScheme();
  const t = scheme === 'dark' ? tokens.dark : tokens.light;
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: t.colors.brand,
        tabBarInactiveTintColor: t.colors.textMuted,
        tabBarStyle: {
          backgroundColor: t.colors.surface,
          borderTopColor: t.colors.border,
          height: 58,
        },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
      }}
    >
      <Tab.Screen name="Publish" component={PublishScreen} options={{ tabBarIcon: ({ color, size }) => <Ionicons name="add-circle" color={color} size={size} /> }} />
      <Tab.Screen name="AddRestaurant" component={AddRestaurantScreen} options={{ tabBarIcon: ({ color, size }) => <Ionicons name="storefront" color={color} size={size} /> }} />
      <Tab.Screen name="Orders" component={OrdersScreen} options={{ tabBarIcon: ({ color, size }) => <Ionicons name="receipt" color={color} size={size} /> }} />
      <Tab.Screen name="Scan" component={ScanScreen} options={{ tabBarIcon: ({ color, size }) => <Ionicons name="qr-code" color={color} size={size} /> }} />
      <Tab.Screen name="Profile" component={ProfileScreenComponent} options={{ tabBarIcon: ({ color, size }) => <Ionicons name="person" color={color} size={size} /> }} />
    </Tab.Navigator>
  );
}

function Tabs() {
  const { user } = useAuth();
  const role = user?.role || 'CUSTOMER';
  return role === 'MERCHANT' ? <MerchantTabs /> : <CustomerTabs />;
}

const linking: LinkingOptions<RootStackParamList> = {
  prefixes: ['makly://', 'exp://'],
  config: {
    screens: {
      Tabs: {
        screens: {
          List: 'list',
          Map: 'map',
          Reservations: 'reservations',
          Profile: 'profile',
          Publish: 'publish',
          Orders: 'orders',
          Scan: 'scan',
        },
      },
      ReservationDetails: 'reservation/:id',
      Confirmation: 'confirmation',
    },
  },
};

export function AppNavigator() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Chargement...</Text>
      </View>
    );
  }

  return (
    <NavigationContainer linking={linking}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="Tabs" component={Tabs} />
            <Stack.Screen name="ReservationDetails" component={ReservationDetailsScreen} />
            <Stack.Screen name="Confirmation" component={ConfirmationScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}


