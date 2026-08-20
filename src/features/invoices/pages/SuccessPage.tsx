import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCreditData } from '../../../core/context/CreditContext';
import { formatPesos } from '../../../core/utils/formatters';
import { motion, AnimatePresence } from 'motion/react';
import './SuccessPage.css';

export const SuccessPage: React.FC = () => {
  const navigate = useNavigate();
  const { lastPaymentAmount, carrierPhone, setCarrierPhone } = useCreditData();
  
  const [carrierPhoneInput, setCarrierPhoneInput] = useState(carrierPhone);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isEditingPhone, setIsEditingPhone] = useState(false);

  const handleSavePhoneFromSuccess = () => {
    setCarrierPhone(carrierPhoneInput);
    localStorage.setItem('telefonoTransportista', carrierPhoneInput);
    setErrorMessage('El número de transportista ha sido actualizado y la confirmación reenviada exitosamente.');
    setIsEditingPhone(false);
    setTimeout(() => {
      setErrorMessage(null);
    }, 4000);
  };

  return (
    <div className="mobile-app-wrapper">
      <div className="mobile-app-container">
        <div className="success-screen-layout animate-fade-in">
          <div className="success-content-card">
            <div className="success-logo-wrapper">
              <img src="/Alpina.png" alt="Alpina" className="success-logo-img" />
            </div>

            <div className="success-checkmark-circle">
              <svg viewBox="0 0 52 52" className="checkmark-svg">
                <circle cx="26" cy="26" r="25" fill="none" className="checkmark-circle" />
                <path fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" className="checkmark-check" />
              </svg>
            </div>

            <h2 className="success-title-text">
              Tu pago por <span className="highlight-amount">{formatPesos(lastPaymentAmount)}</span> para Alpina ha sido recibido exitosamente.
            </h2>

            <div className="success-info-phone-card" style={{ borderTop: '1px solid #e2e8f0', paddingTop: '16px', marginTop: '16px' }}>
              <div className="phone-card-icon-wrapper" style={{ flexShrink: 0, width: '40px', height: '40px', background: '#e5e3f6', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" width="20" height="20" style={{ color: '#251886' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-6 18.75h12" />
                </svg>
              </div>
              <div className="phone-card-details-text" style={{ fontSize: '0.8rem', color: '#1e293b' }}>
                <span>El comprobante ha sido enviado al número telefónico </span>
                <strong style={{ color: '#251886' }}>+57 {carrierPhone}</strong>
              </div>
            </div>
          </div>

          <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '20px' }}>
            <button 
              className="btn" 
              onClick={() => setIsEditingPhone(true)} 
              style={{ background: '#402FCA', color: 'white', borderRadius: '8px', padding: '10px 24px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', fontWeight: '600', marginBottom: '24px' }}
            >
              Editar número
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" width="16" height="16">
                <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.83 21.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" />
              </svg>
            </button>

            <h3 className="success-thanks-message" style={{ margin: '0 0 24px 0', fontSize: '1.25rem', fontWeight: 'bold' }}>¡Gracias!</h3>

            <button
              className="btn btn-secondary-outline-pill success-home-btn"
              onClick={() => navigate('/dashboard', { state: { initialTab: 'inicio' } })}
              style={{ background: 'white', border: '1px solid #402FCA', color: '#402FCA', borderRadius: '8px', width: '100%', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" width="18" height="18">
                <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
              </svg>
              Volver al inicio
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isEditingPhone && (
            <>
              <motion.div
                className="bottom-sheet-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsEditingPhone(false)}
                style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.4)', zIndex: 50 }}
              />
              <motion.div
                className="bottom-sheet-overlay"
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
                style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'white', borderTopLeftRadius: '24px', borderTopRightRadius: '24px', padding: '24px', zIndex: 60, boxShadow: '0 -4px 20px rgba(0,0,0,0.1)' }}
              >
                <div className="sheet-drag-handle" style={{ width: '40px', height: '4px', background: '#cbd5e1', borderRadius: '4px', margin: '0 auto 20px' }}></div>
                
                <h3 className="confirm-prompt-title text-center mb-4" style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Edita el número del transportista</h3>
                
                {errorMessage && (
                  <div className="bottom-sheet-error-banner mb-3 text-center" style={{ color: '#10b981', background: '#d1fae5', padding: '8px', borderRadius: '8px', fontSize: '0.85rem' }}>
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="sheet-carrier-phone-input-group mt-3">
                  <label htmlFor="carrierPhoneInput" className="phone-input-label" style={{ display: 'block', fontSize: '0.8rem', color: '#64748b', marginBottom: '8px' }}>Ingresa el nuevo teléfono del transportista</label>
                  <input
                    id="carrierPhoneInput"
                    type="text"
                    className="sheet-number-underline-input text-center w-full"
                    placeholder="Ej: 321 456 7890"
                    value={carrierPhoneInput}
                    onChange={(e) => setCarrierPhoneInput(e.target.value)}
                    autoFocus
                    required
                    style={{ width: '100%', fontSize: '1.2rem', padding: '8px', border: 'none', borderBottom: '2px solid #251886', outline: 'none', background: 'transparent' }}
                  />
                </div>

                <div className="mt-5">
                  <button 
                    className="btn btn-primary-pill-action w-full mb-3" 
                    onClick={handleSavePhoneFromSuccess}
                    style={{ background: '#402FCA', color: 'white', borderRadius: '999px', width: '100%', padding: '14px', fontSize: '0.85rem', fontWeight: 'bold' }}
                  >
                    Confirmar número de transportista y volver a enviar la confirmación de pago
                  </button>
                  <button 
                    className="btn btn-secondary-outline-pill w-full" 
                    onClick={() => {
                      setIsEditingPhone(false);
                      setCarrierPhoneInput(carrierPhone);
                    }}
                    style={{ width: '100%', padding: '12px' }}
                  >
                    CANCELAR
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
