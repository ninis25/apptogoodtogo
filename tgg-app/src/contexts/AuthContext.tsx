import React from 'react';
import * as SecureStore from 'expo-secure-store';
import { http } from '../api/http';

export type Role = 'CUSTOMER' | 'MERCHANT' | 'ADMIN';
type User = { id: string; email: string; role: Role };

type AuthContextValue = {
  user: User | null;
  accessToken: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = React.createContext<AuthContextValue | undefined>(undefined);

async function ensureDeviceId() {
  let deviceId = await SecureStore.getItemAsync('deviceId');
  if (!deviceId) {
    deviceId = `dev-${Date.now()}-${Math.random()}`;
    await SecureStore.setItemAsync('deviceId', deviceId);
  }
  return deviceId;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User | null>(null);
  const [accessToken, setAccessToken] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    (async () => {
      const storedAccess = await SecureStore.getItemAsync('accessToken');
      const storedRefresh = await SecureStore.getItemAsync('refreshToken');
      const deviceId = await ensureDeviceId();
      if (storedRefresh && !storedAccess) {
        try {
          const res = await http.post('/auth/refresh', { refreshToken: storedRefresh, deviceId });
          await SecureStore.setItemAsync('accessToken', res.data.accessToken);
          await SecureStore.setItemAsync('refreshToken', res.data.refreshToken);
          setAccessToken(res.data.accessToken);
          setUser(res.data.user);
        } catch {}
      } else if (storedAccess) {
        setAccessToken(storedAccess);
      }
      setIsLoading(false);
    })();
  }, []);

  const login = React.useCallback(async (email: string, password: string) => {
    const deviceId = await ensureDeviceId();
    const res = await http.post('/auth/login', { email, password, deviceId });
    setUser(res.data.user);
    setAccessToken(res.data.accessToken);
    await SecureStore.setItemAsync('accessToken', res.data.accessToken);
    await SecureStore.setItemAsync('refreshToken', res.data.refreshToken);
  }, []);

  const register = React.useCallback(async (email: string, password: string) => {
    const deviceId = await ensureDeviceId();
    const res = await http.post('/auth/register', { email, password, deviceId });
    setUser(res.data.user);
    setAccessToken(res.data.accessToken);
    await SecureStore.setItemAsync('accessToken', res.data.accessToken);
    await SecureStore.setItemAsync('refreshToken', res.data.refreshToken);
  }, []);

  const logout = React.useCallback(async () => {
    const refreshToken = await SecureStore.getItemAsync('refreshToken');
    try {
      if (refreshToken) await http.post('/auth/logout', { refreshToken });
    } catch {}
    await SecureStore.deleteItemAsync('accessToken');
    await SecureStore.deleteItemAsync('refreshToken');
    setUser(null);
    setAccessToken(null);
  }, []);

  const value: AuthContextValue = { user, accessToken, isLoading, login, register, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}




