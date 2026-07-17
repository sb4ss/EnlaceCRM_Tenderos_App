import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  /** Redirige al dashboard si el usuario YA tiene sesión (para páginas de auth) */
  redirectIfAuthenticated?: boolean;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  redirectIfAuthenticated = false,
}) => {
  const { isAuthenticated } = useAuth();

  // Si ya está autenticado y la ruta es solo para no-autenticados → dashboard
  if (redirectIfAuthenticated && isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  // Si la ruta requiere auth completa y no hay sesión → primer login
  if (!redirectIfAuthenticated && !isAuthenticated) {
    return <Navigate to="/auth/first-login" replace />;
  }

  return <>{children}</>;
};

