import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { credentials$, setCredentials, clearCredentials } from './credentials.store';
import type { Credentials } from './credentials.store';

interface AuthContextType {
  credentials: Credentials | null;
  isAuthenticated: boolean;
  login: (credentials: Credentials) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({
  credentials: null,
  isAuthenticated: false,
  login: () => {},
  logout: () => {},
});

export const useAuthContext = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [credentials, setLocalCredentials] = useState<Credentials | null>(credentials$.getValue());

  useEffect(() => {
    const sub = credentials$.subscribe(setLocalCredentials);
    return () => sub.unsubscribe();
  }, []);

  const login = (creds: Credentials) => setCredentials(creds);
  const logout = () => clearCredentials();

  return (
    <AuthContext.Provider value={{ credentials, isAuthenticated: credentials !== null, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
