import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { FirstLoginPage } from '../../features/auth/pages/FirstLoginPage';
import { OTPPage } from '../../features/auth/pages/OTPPage';
import { ProtectedRoute } from './ProtectedRoute';

import { DashboardProvider } from '../../features/dashboard/context/DashboardContext';
import { DashboardPage } from '../../features/dashboard/pages/DashboardPage';
import { UserProfilePage } from '../../features/dashboard/pages/UserProfilePage';
import { HelpFAQPage } from '../../features/dashboard/pages/HelpFAQPage';
import { PayQuotaPage } from '../../features/dashboard/pages/PayQuotaPage';
import { CorresponsalesMapPage } from '../../features/dashboard/pages/CorresponsalesMapPage';
import { AlpinaInvoicesPage } from '../../features/dashboard/pages/AlpinaInvoicesPage';
import { SuccessPage } from '../../features/dashboard/pages/SuccessPage';
import { PaymentConfirmationPage } from '../../features/dashboard/pages/PaymentConfirmationPage';

const SmartRedirect: React.FC = () => {
  const { user } = useAuth();
  return <Navigate to={user ? '/dashboard' : '/auth/first-login'} replace />;
};

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<SmartRedirect />} />

      <Route
        path="/auth/first-login"
        element={
          <ProtectedRoute redirectIfAuthenticated>
            <FirstLoginPage />
          </ProtectedRoute>
        }
      />

      <Route path="/auth/otp" element={<OTPPage />} />

      {/* ── Rutas protegidas del Dashboard (Envueltas en DashboardProvider) ── */}
      <Route
        path="/dashboard/*"
        element={
          <ProtectedRoute>
            <DashboardProvider>
              <Routes>
                <Route path="" element={<DashboardPage />} />
                <Route path="perfil" element={<UserProfilePage />} />
                <Route path="ayuda" element={<HelpFAQPage />} />
                <Route path="pagar-cuota" element={<PayQuotaPage />} />
                <Route path="mapa-corresponsales" element={<CorresponsalesMapPage />} />
                <Route path="facturas-alpina" element={<AlpinaInvoicesPage />} />
                <Route path="confirmacion-pago" element={<PaymentConfirmationPage />} />
                <Route path="pago-exitoso" element={<SuccessPage />} />
              </Routes>
            </DashboardProvider>
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<SmartRedirect />} />
    </Routes>
  );
};
