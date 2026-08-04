import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './PaymentConfirmationPage.css';

export const PaymentConfirmationPage: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/dashboard/pago-exitoso');
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="mobile-app-wrapper">
      <div className="mobile-app-container">
        <div className="flow-inner-layout simple-confirmation-layout">
          <div className="simple-confirmation-content">
            <div className="simple-loader-container">
              <svg xmlns="http://www.w3.org/2000/svg" className="bank-icon-simple" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
              </svg>
              <div className="spinner-ring"></div>
            </div>
            
            <h2 className="simple-confirmation-title">Confirma en tu banco</h2>
            <p className="simple-confirmation-desc">
              Abre tu aplicación bancaria para autorizar el pago de forma segura.
            </p>
            
            <p className="simple-waiting-text">Esperando confirmación...</p>
          </div>
        </div>
      </div>
    </div>
  );
};


