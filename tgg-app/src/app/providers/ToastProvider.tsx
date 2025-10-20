import React from 'react';
import { View } from 'react-native';
import { Text } from '../../components/shared/Text';

type Toast = { id: number; message: string };

type ToastContextValue = {
  show: (message: string) => void;
};

const ToastContext = React.createContext<ToastContextValue | undefined>(undefined);

export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<Toast[]>([]);

  const show = React.useCallback((message: string) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const value = React.useMemo(() => ({ show }), [show]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <View
        pointerEvents="none"
        style={{ position: 'absolute', bottom: 24, left: 0, right: 0, alignItems: 'center', paddingHorizontal: 16 }}
      >
        {toasts.map((t) => (
          <View key={t.id} style={{ backgroundColor: '#2c3e50', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 8, marginTop: 8 }}>
            <Text style={{ color: 'white' }}>{t.message}</Text>
          </View>
        ))}
      </View>
    </ToastContext.Provider>
  );
}



