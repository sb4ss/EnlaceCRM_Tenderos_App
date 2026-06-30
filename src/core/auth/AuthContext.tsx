import React, { createContext, useContext, useState, useCallback } from 'react';

// ─── Tipos ────────────────────────────────────────────────────────────────────

export interface AuthUser {
  name: string;
  token: string;
  id: string;
  status: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (user: AuthUser) => void;
  logout: () => void;
}

// ─── Clave de localStorage ────────────────────────────────────────────────────

const STORAGE_KEY = 'enlacecrm_session';

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function readSession(): AuthUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

function writeSession(user: AuthUser) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem(STORAGE_KEY);
}

// ─── Contexto ────────────────────────────────────────────────────────────────

const AuthContext = createContext<AuthContextValue | null>(null);

// ─── Provider ────────────────────────────────────────────────────────────────

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Lee la sesión guardada al montar (primer render)
  const [user, setUser] = useState<AuthUser | null>(() => readSession());

  const login = useCallback((newUser: AuthUser) => {
    writeSession(newUser);
    setUser(newUser);
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: user !== null, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// ─── Hook ────────────────────────────────────────────────────────────────────

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>');
  return ctx;
}
