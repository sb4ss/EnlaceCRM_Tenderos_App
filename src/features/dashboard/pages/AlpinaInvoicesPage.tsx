import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useDashboardData } from '../context/DashboardContext';
import { formatPesos } from '../utils/formatters';
import './DashboardPage.css';

export const AlpinaInvoicesPage: React.FC = () => {
  const navigate = useNavigate();
  const { 
    invoices, setInvoices, 
    cupoDisponible, setCupoDisponible, 
    setCupoUsado, 
    carrierPhone, setCarrierPhone,
    setMovements,
    setLastPaymentAmount
  } = useDashboardData();

  const [selectedInvoiceIds, setSelectedInvoiceIds] = useState<string[]>([]);
  const [invoicePaymentStep, setInvoicePaymentStep] = useState<'none' | 'amount' | 'account' | 'confirm'>('none');
  const [paymentAmountInput, setPaymentAmountInput] = useState<string>('');
  const [selectedAccount, setSelectedAccount] = useState<'nequi' | 'bogota' | null>(null);
  const [carrierPhoneInput, setCarrierPhoneInput] = useState<string>(carrierPhone);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isProcessingPayment, setIsProcessingPayment] = useState<boolean>(false);

  const totalAlpinaAdeudado = invoices.reduce((sum, inv) => sum + inv.faltante, 0);

  const handleInvoiceSelect = (id: string) => {
    const selected = invoices.find(inv => inv.id === id);
    if (!selected) return;

    if (selectedInvoiceIds.includes(id)) {
      setSelectedInvoiceIds(selectedInvoiceIds.filter(item => item !== id));
      if (selectedInvoiceIds.length <= 1) {
        setInvoicePaymentStep('none');
        setPaymentAmountInput('');
      }
    } else {
      setSelectedInvoiceIds([id]);
      setPaymentAmountInput(selected.faltante.toString());
      setInvoicePaymentStep('amount');
    }
    setErrorMessage(null);
  };

  const handleAmountSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const amount = Number(paymentAmountInput);
    const selectedId = selectedInvoiceIds[0];
    const selected = invoices.find(inv => inv.id === selectedId);

    if (!selected) return;

    if (isNaN(amount) || amount < 10000) {
      setErrorMessage('El valor mínimo permitido es $10.000');
      return;
    }

    if (amount > selected.faltante) {
      setErrorMessage('No puede ingresar un valor mayor al total de la factura seleccionada');
      return;
    }

    if (amount > cupoDisponible) {
      setErrorMessage('No puede ingresar un valor mayor al total del cupo disponible');
      return;
    }

    setInvoicePaymentStep('account');
  };

  const handleAccountSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAccount) {
      setErrorMessage('Por favor seleccione una cuenta para pagar.');
      return;
    }
    setErrorMessage(null);
    setInvoicePaymentStep('confirm');
  };

  const handlePaymentConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = Number(paymentAmountInput);

    if (!carrierPhoneInput || carrierPhoneInput.trim().length < 10) {
      setErrorMessage('Por favor ingrese un número de teléfono válido.');
      return;
    }

    setIsProcessingPayment(true);

    setTimeout(() => {
      setCupoUsado(prev => prev + amount);
      setCupoDisponible(prev => prev - amount);

      const selectedId = selectedInvoiceIds[0];
      const selected = invoices.find(inv => inv.id === selectedId);

      setInvoices(prevInvoices => prevInvoices.map(inv => {
        if (inv.id === selectedId) {
          return {
            ...inv,
            pagado: inv.pagado + amount,
            faltante: inv.faltante - amount
          };
        }
        return inv;
      }).filter(inv => inv.faltante > 0));

      const newMovement = {
        id: `m${Date.now()}`,
        idTipoMovimiento: 1 as const,
        fechaHora: new Date().toISOString(),
        descripcion: 'Pago a proveedor (Alpina)',
        nroFacturaAlpina: selected?.factura || '',
        monto: amount,
        telefonoTransportista: carrierPhoneInput,
      };

      setMovements(prev => [newMovement, ...prev]);

      setLastPaymentAmount(amount);
      setCarrierPhone(carrierPhoneInput);
      localStorage.setItem('telefonoTransportista', carrierPhoneInput);

      setIsProcessingPayment(false);
      navigate('/dashboard/confirmacion-pago');
    }, 2500);
  };

  return (
    <div className="mobile-app-wrapper">
      <div className="mobile-app-container">
        <div className="flow-inner-layout animate-slide-up" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <div className="flow-header">
            <button className="back-arrow-btn" onClick={() => navigate('/dashboard')}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" width="20" height="20">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
              </svg>
            </button>
            <div className="flow-header-titles">
              <span>Pago a Proveedor</span>
            </div>
          </div>

          <div className="flow-content-area-scrollable">
            <div className="provider-header-invoices-card">
              <div className="provider-invoices-row">
                <div>
                  <h2 className="provider-invoices-title">Alpina Productos Alimenticios S.A</h2>
                  <p className="provider-invoices-desc">Facturas pendientes: {invoices.length}</p>
                  <p className="provider-invoices-due-total">Total adeudado: <strong>{formatPesos(totalAlpinaAdeudado)}</strong></p>
                </div>
                <img src="/Alpina.png" alt="Alpina" className="provider-invoices-logo" />
              </div>
            </div>

            <div className="section-subheading-title">
              FACTURAS DISPONIBLES PARA PAGO
            </div>

            {invoices.length === 0 ? (
              <div className="empty-invoices-card">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="40" height="40">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
                </svg>
                <p>No tienes facturas pendientes de pago.</p>
              </div>
            ) : (
              <div className="invoices-selection-list">
                {invoices.map((inv) => {
                  const isSelected = selectedInvoiceIds.includes(inv.id);
                  return (
                    <div
                      key={inv.id}
                      className={`invoice-selectable-card ${isSelected ? 'selected-border' : ''}`}
                      onClick={() => handleInvoiceSelect(inv.id)}
                    >
                      <div className="invoice-selectable-checkbox-wrapper">
                        <div className={`checkbox-circle-element ${isSelected ? 'checked' : ''}`}>
                          {isSelected && (
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                              <path fillRule="evenodd" d="M19.916 4.627a.75.75 0 0 1 .208 1.04l-9 13.5a.75.75 0 0 1-1.154.114l-6-6a.75.75 0 0 1 1.06-1.06l5.353 5.353 8.493-12.74a.75.75 0 0 1 1.04-.207Z" clipRule="evenodd" />
                            </svg>
                          )}
                        </div>
                        <span className="invoice-card-number-label">Factura #{inv.factura}</span>
                      </div>
                      <div className="invoice-card-right-values">
                        <span className="invoice-card-label-small">Total:</span>
                        <strong className="invoice-card-total-amount">{formatPesos(inv.faltante)}</strong>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <AnimatePresence>
            {invoicePaymentStep !== 'none' && (
              <>
                <motion.div
                  className="bottom-sheet-backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.5 }}
                  exit={{ opacity: 0 }}
                  onClick={() => {
                    setInvoicePaymentStep('none');
                    setSelectedInvoiceIds([]);
                    setErrorMessage(null);
                  }}
                ></motion.div>

                <motion.div
                  className="bottom-sheet-container-box"
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '100%' }}
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                >
                  <div className="bottom-sheet-drag-handle"></div>

                  {errorMessage && (
                    <div className="bottom-sheet-error-banner animate-shake">
                      <span>⚠️ {errorMessage}</span>
                    </div>
                  )}

                  {invoicePaymentStep === 'amount' && (
                    <form onSubmit={handleAmountSubmit} className="bottom-sheet-inner-form">
                      <div className="sheet-header-details">
                        <span className="sheet-title-main">Factura #{invoices.find(inv => inv.id === selectedInvoiceIds[0])?.factura}</span>
                        <span className="sheet-value-subtitle">Total: {formatPesos(invoices.find(inv => inv.id === selectedInvoiceIds[0])?.faltante || 0)}</span>
                      </div>

                      <h3 className="sheet-action-prompt-title">Ingresa el monto a pagar</h3>

                      <div className="sheet-amount-input-group">
                        <input
                          type="number"
                          className="sheet-number-underline-input text-center"
                          placeholder="Min: 10.000"
                          value={paymentAmountInput}
                          onChange={(e) => setPaymentAmountInput(e.target.value)}
                          autoFocus
                          required
                        />
                      </div>

                      <div className="sheet-bottom-summary-bar">
                        <div className="summary-left-display">
                          <span>MONTO A PAGAR</span>
                          <strong>{formatPesos(Number(paymentAmountInput) || 0)}</strong>
                        </div>
                        <button type="submit" className="btn btn-primary-pill-action">
                          <span>CONTINUAR</span>
                          <span className="arrow-btn-icon">→</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        className="btn btn-secondary-outline-pill w-full mt-2"
                        onClick={() => {
                          setInvoicePaymentStep('none');
                          setSelectedInvoiceIds([]);
                        }}
                      >
                        CANCELAR
                      </button>
                    </form>
                  )}

                  {invoicePaymentStep === 'account' && (
                    <form onSubmit={handleAccountSubmit} className="bottom-sheet-inner-form">
                      <div className="sheet-header-details">
                        <span className="sheet-title-main">Factura #{invoices.find(inv => inv.id === selectedInvoiceIds[0])?.factura}</span>
                        <span className="sheet-value-subtitle">Total: {formatPesos(invoices.find(inv => inv.id === selectedInvoiceIds[0])?.faltante || 0)}</span>
                      </div>

                      <h3 className="sheet-action-prompt-title">Desde que cuenta quieres pagar?</h3>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', margin: '20px 0' }}>
                        <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <input type="radio" name="account" value="nequi" checked={selectedAccount === 'nequi'} onChange={() => setSelectedAccount('nequi')} style={{ width: '20px', height: '20px' }} />
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: '2px solid #ccc' }}></div>
                              <span style={{ fontWeight: 'bold', fontSize: '14px', letterSpacing: '1px' }}>NEQUI</span>
                            </div>
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                            <span style={{ fontSize: '10px', color: '#666' }}>Llave</span>
                            <div style={{ border: '1px solid #ccc', borderRadius: '4px', padding: '4px 8px', minWidth: '100px', textAlign: 'center', fontWeight: 'bold' }}>
                              71379175
                            </div>
                          </div>
                        </label>

                        <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <input type="radio" name="account" value="bogota" checked={selectedAccount === 'bogota'} onChange={() => setSelectedAccount('bogota')} style={{ width: '20px', height: '20px' }} />
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: '2px solid #ccc' }}></div>
                              <div style={{ fontWeight: 'bold', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                <div style={{ width: '20px', height: '20px', backgroundColor: '#ffd700', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '12px' }}>B</div>
                                <span style={{ fontSize: '12px', color: '#333' }}>Banco de Bogotá</span>
                              </div>
                            </div>
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                            <span style={{ fontSize: '10px', color: '#666' }}>Llave</span>
                            <div style={{ border: '1px solid #ccc', borderRadius: '4px', padding: '4px 8px', minWidth: '100px', textAlign: 'center', fontWeight: 'bold' }}>
                              71379175
                            </div>
                          </div>
                        </label>
                      </div>

                      <div className="sheet-bottom-summary-bar">
                        <div className="summary-left-display">
                          <span>MONTO A PAGAR</span>
                          <strong>{formatPesos(Number(paymentAmountInput) || 0)}</strong>
                        </div>
                        <button type="submit" className="btn btn-primary-pill-action">
                          <span>CONTINUAR</span>
                          <span className="arrow-btn-icon">→</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        className="btn btn-secondary-outline-pill w-full mt-2"
                        onClick={() => setInvoicePaymentStep('amount')}
                      >
                        VOLVER
                      </button>
                    </form>
                  )}

                  {invoicePaymentStep === 'confirm' && (
                    <form onSubmit={handlePaymentConfirm} className="bottom-sheet-inner-form">
                      {isProcessingPayment ? (
                        <div className="sheet-loader-processing">
                          <div className="spinner-loader-circle"></div>
                          <p>Procesando pago con Enlace Fiado...</p>
                          <small>Enviando notificación al transportista...</small>
                        </div>
                      ) : (
                        <>
                          <div className="sheet-header-details text-center">
                            <h3 className="confirm-prompt-title">¿Estás seguro que deseas pagar?</h3>
                            <h2 className="confirm-amount-display">{formatPesos(Number(paymentAmountInput))} a Alpina</h2>
                          </div>

                          <div className="sheet-carrier-phone-input-group mt-3">
                            <label htmlFor="carrierPhoneInput" className="phone-input-label">Ingresa el teléfono del transportista</label>
                            <input
                              id="carrierPhoneInput"
                              type="text"
                              className="sheet-number-underline-input text-center"
                              placeholder="Ej: 321 456 7890"
                              value={carrierPhoneInput}
                              onChange={(e) => setCarrierPhoneInput(e.target.value)}
                              autoFocus
                              required
                            />
                          </div>

                          <div className="sheet-bottom-summary-bar mt-4">
                            <div className="summary-left-display">
                              <span>MONTO A PAGAR</span>
                              <strong>{formatPesos(Number(paymentAmountInput))}</strong>
                            </div>
                            <button type="submit" className="btn btn-primary-pill-action">
                              <span>PAGAR FACTURA</span>
                              <span className="arrow-btn-icon">→</span>
                            </button>
                          </div>

                          <button
                            type="button"
                            className="btn btn-secondary-outline-pill w-full mt-2"
                            onClick={() => setInvoicePaymentStep('account')}
                          >
                            CANCELAR
                          </button>
                        </>
                      )}
                    </form>
                  )}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
