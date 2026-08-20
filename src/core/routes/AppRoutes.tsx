import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { FirstLoginPage } from '../../features/auth/pages/FirstLoginPage';
import { OTPPage } from '../../features/auth/pages/OTPPage';
import { ProtectedRoute } from './ProtectedRoute';

import { CreditProvider } from '../context/CreditContext';
import { DashboardPage } from '../../features/dashboard/pages/DashboardPage';
import { UserProfilePage } from '../../features/profile/pages/UserProfilePage';
import { HelpFAQPage } from '../../features/help/pages/HelpFAQPage';
import { PayQuotaPage } from '../../features/credit-payment/pages/PayQuotaPage';
import { CorresponsalesMapPage } from '../../features/corresponsales/pages/CorresponsalesMapPage';
import { AlpinaInvoicesPage } from '../../features/invoices/pages/AlpinaInvoicesPage';
import { SuccessPage } from '../../features/invoices/pages/SuccessPage';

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

      {/* ── Rutas protegidas del Dashboard (Envueltas en CreditProvider) ── */}
      <Route
        path="/dashboard/*"
        element={
          <ProtectedRoute>
            <CreditProvider>
              <Routes>
                <Route path="" element={<DashboardPage />} />
                <Route path="perfil" element={<UserProfilePage />} />
                <Route path="ayuda" element={<HelpFAQPage />} />
                <Route path="pagar-cuota" element={<PayQuotaPage />} />
                <Route path="mapa-corresponsales" element={<CorresponsalesMapPage />} />
                <Route path="facturas-alpina" element={<AlpinaInvoicesPage />} />
                <Route path="pago-exitoso" element={<SuccessPage />} />
              </Routes>
            </CreditProvider>
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<SmartRedirect />} />
    </Routes>
  );
};
