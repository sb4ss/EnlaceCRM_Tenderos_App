import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { FirstLoginPage } from '../../features/auth/pages/FirstLoginPage';
import { OTPPage } from '../../features/auth/pages/OTPPage';
import { ReturnUserPage } from '../../features/auth/pages/ReturnUserPage';
import { DashboardPage } from '../../features/dashboard/pages/DashboardPage';
import { ProtectedRoute } from './ProtectedRoute';

/**
 * Redirige inteligentemente según si el usuario ya tiene datos guardados:
 *   - Sin datos → primer inicio de sesión → /auth/first-login
 *   - Con datos  → usuario recurrente      → /auth/welcome-back
 */
const SmartRedirect: React.FC = () => {
  const { user } = useAuth();
  return <Navigate to={user ? '/auth/welcome-back' : '/auth/first-login'} replace />;
};

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Redirección inteligente según estado de sesión */}
      <Route path="/" element={<SmartRedirect />} />

      {/* ── Primer inicio de sesión (sin datos locales) ───────────────────── */}
      <Route
        path="/auth/first-login"
        element={
          <ProtectedRoute redirectIfAuthenticated>
            <FirstLoginPage />
          </ProtectedRoute>
        }
      />

      {/* ── OTP — accesible desde ambos flujos ────────────────────────────── */}
      <Route path="/auth/otp" element={<OTPPage />} />

      {/* ── Usuario recurrente (con datos locales) ────────────────────────── */}
      <Route
        path="/auth/welcome-back"
        element={
          <ProtectedRoute requireUser>
            <ReturnUserPage />
          </ProtectedRoute>
        }
      />

      {/* ── Rutas protegidas (requieren token activo) ─────────────────────── */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />

      {/* Catch-all */}
      <Route path="*" element={<SmartRedirect />} />
    </Routes>
  );
};
