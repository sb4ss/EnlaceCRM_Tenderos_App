import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../core/auth/AuthContext';
import { useDashboardData } from '../context/DashboardContext';
import { formatPesos } from '../utils/formatters';
import './DashboardPage.css';

export const PayQuotaPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { cupoUsado, setCupoUsado, setCupoDisponible, cupoTotal, setMovements } = useDashboardData();
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  const handlePayQuotaPSE = () => {
    setIsProcessingPayment(true);
    setTimeout(() => {
      // aqui abro el navegador y redirijo a pse
      window.location.href = 'https://portalpagos.payty.com/PortalPagosPayty/WEB/?codigoConvenio=112878';
      setIsProcessingPayment(false);
    }, 1000);
  };

  return (
    <div className="mobile-app-wrapper">
      <div className="mobile-app-container">
        <div className="flow-inner-layout animate-slide-up">
          <div className="flow-header">
            <button className="back-arrow-btn" onClick={() => navigate('/dashboard')}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" width="20" height="20">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
              </svg>
            </button>
            <div className="flow-header-titles">
              <span>Hola, {user?.name || 'Laura Martinez'}</span>
            </div>
          </div>

          <div className="flow-content-area">
            <div className="card shadow-card py-4 text-center">
              <div className="quota-debt-row text-center mb-3">
                <span className="quota-debt-label">Deuda total</span>
                <h2 className="quota-debt-value">
                  {formatPesos(cupoUsado)}
                  <span className="decimal-cents">,00</span>
                </h2>
              </div>

              <div className="quota-details-summary mb-3">
                <div className="summary-item">
                  <span>Próximo pago</span>
                  <strong>{formatPesos(cupoUsado)}</strong>
                </div>
                <div className="summary-item">
                  <span>Fecha del siguiente abono</span>
                  <strong>5 de Julio 2026</strong>
                </div>
              </div>

              <h3 className="section-subtitle font-bold text-center mt-4">¿Cómo quieres pagar?</h3>

              <button className="payment-method-tile-btn" onClick={handlePayQuotaPSE} disabled={isProcessingPayment}>
                <div className="tile-btn-left">
                  <span className="tile-btn-title">Pago<br />digital vía PSE</span>
                  <span className="tile-btn-desc">Paga de forma segura desde tu cuenta bancaria.</span>
                </div>
                <img src="/PSELOGO.png" alt="PSE" className="pse-logo-img" />
              </button>

              <button className="payment-method-tile-btn" onClick={() => navigate('/dashboard/mapa-corresponsales')}>
                <div className="tile-btn-left">
                  <span className="tile-btn-title">Pago en corresponsales<br />y oficinas</span>
                  <span className="tile-btn-desc">Realiza tu pago en puntos Efecty autorizados.</span>
                </div>
                <div className="tile-btn-map-icon-wrapper">
                  <img src="/mapa.png" alt="Mapa" className="map-tile-img" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
