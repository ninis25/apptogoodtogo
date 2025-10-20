import React from 'react';

export type UserRole = 'customer' | 'merchant';

interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}


type AuthContextValue = {
  user: User | null;
  role: UserRole;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  register: (email: string, password: string, name: string, role: UserRole) => Promise<void>;
  logout: () => Promise<void>;
  setRole: (role: UserRole) => void;
  isLoading: boolean;
};

const AuthContext = React.createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    // Pour la démo, on ne charge pas d'utilisateur stocké
    setIsLoading(false);
  };

  const login = async (email: string, password: string, role: UserRole) => {
    const newUser: User = {
      id: Date.now().toString(),
      email,
      name: email.split('@')[0],
      role,
    };
    
    setUser(newUser);
  };

  const register = async (email: string, password: string, name: string, role: UserRole) => {
    const newUser: User = {
      id: Date.now().toString(),
      email,
      name,
      role,
    };
    
    setUser(newUser);
  };

  const logout = async () => {
    setUser(null);
  };

  const setRole = (newRole: UserRole) => {
    if (user) {
      const updatedUser = { ...user, role: newRole };
      setUser(updatedUser);
    }
  };

  const value = React.useMemo<AuthContextValue>(() => ({ 
    user, 
    role: user?.role || 'customer', 
    login, 
    register, 
    logout, 
    setRole, 
    isLoading 
  }), [user, isLoading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export function RequireRole({ allow, children }: { allow: UserRole | UserRole[]; children: React.ReactNode }) {
  const { role } = useAuth();
  const allowed = Array.isArray(allow) ? allow : [allow];
  if (!allowed.includes(role)) return null;
  return <>{children}</>;
}
