import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../../../core/auth/AuthContext';
import { useDashboardData } from '../context/DashboardContext';
import { formatPesos } from '../utils/formatters';
import './DashboardPage.css';
import { usePullToRefresh } from '../hooks/usePullToRefresh';





export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const {
    cupoDisponible, cupoUsado, cupoTotal,
    invoices, movements
  } = useDashboardData();

  // Permite abrir una pestaña por defecto si venimos de otra página (ej. después de pagar)
  const initialTab = location.state?.initialTab || 'inicio';
  const [activeTab, setActiveTab] = useState<'inicio' | 'movimientos' | 'credito'>(initialTab);

  const totalAlpinaAdeudado = invoices.reduce((sum, inv) => sum + inv.faltante, 0);

  const openPayQuota = () => {
    if (cupoUsado <= 0) {
      alert("No tienes deuda pendiente por pagar.");
      return;
    }
    navigate('/dashboard/pagar-cuota');
  };

  const openAlpinaInvoices = () => {
    navigate('/dashboard/facturas-alpina');
  };


  // Regarga 
  const { containerRef, indicatorRef, headerRef } = usePullToRefresh({
    threshold: 80,
    onRefresh: async () => {
      window.location.reload();
      console.log("regarga")
    },
    headerBaseHeight: 140,
    maxHeaderStretch: 40,
  });

  return (
    <div className="mobile-app-wrapper">
      <div className="mobile-app-container">
        <div className="app-main-layout">



          {/* Header Banner Curvado */}
          <div className="app-header-banner" ref={headerRef}>

            <div className='loader-refresh' ref={indicatorRef}></div>
            <div className="header-top-row">
              <div className='header-row-container'>

                <span className="greeting-text">Buenas tardes,</span>
                <h1 className="user-name-text">{user?.name || 'Laura Martinez'}</h1>

              </div>


              <section className="header-action-buttons">
                {/* Botón de Usuario -> Abre Vista de Perfil */}

                <button className='icon-circle-btn' onClick={() => navigate('/dashboard/perfil')}>
                  <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-user">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0" />
                    <path d="M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" />
                  </svg>
                </button>


                {/* Icono de Ayuda / Preguntas y Respuestas Abre Vista de FAQ */}

                <button className='icon-circle-btn' onClick={() => navigate('/dashboard/ayuda')}>
                  <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-help-octagon">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M12.802 2.165l5.575 2.389c.48 .206 .863 .589 1.07 1.07l2.388 5.574c.22 .512 .22 1.092 0 1.604l-2.389 5.575c-.206 .48 -.589 .863 -1.07 1.07l-5.574 2.388c-.512 .22 -1.092 .22 -1.604 0l-5.575 -2.389a2.036 2.036 0 0 1 -1.07 -1.07l-2.388 -5.574a2.036 2.036 0 0 1 0 -1.604l2.389 -5.575c.206 -.48 .589 -.863 1.07 -1.07l5.574 -2.388a2.036 2.036 0 0 1 1.604 0" />
                    <path d="M12 16v.01" />
                    <path d="M12 13a2 2 0 0 0 .914 -3.782a1.98 1.98 0 0 0 -2.414 .483" />
                  </svg>
                </button>
              </section>
            </div>

            {/* Capa de fondo 1: Onda secundaria (va detrás, es más larga) */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="header-bg-svg"
              viewBox="0 0 735 339"
              preserveAspectRatio="none"
            >
              <path
                d="M0 0 H735 V279 C735 279 619.5 302 564.5 306 C509.5 310 454 314 375 314 C296 314 187.25 306 97.4998 306 C7.74927 306 0 339 0 339 V0 Z"
                fill="#402FCA"
              />
            </svg>

            {/* Capa de fondo 2: Onda principal (va al frente, es más corta) */}
            <svg xmlns="http://www.w3.org/2000/svg"
              className="header-bg-svg"
              viewBox="0 0 735 339"
              preserveAspectRatio="none">
              <defs>
                <linearGradient id="headerGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#251886" />
                  <stop offset="100%" stopColor="#1e136c" />
                </linearGradient>
              </defs>
              <path
                d="M0 0 H735 V242 C735 242 636.5 288 565 298.5 C493.5 309 454 314 375 314 C296 314 187.25 306 97.4998 306 C7.74927 306 0 339 0 339 V0 Z"
                fill="url(#headerGrad)" />
            </svg>

          </div>

          <div className="app-tab-content" ref={containerRef} style={{ overflowY: 'auto' }}>

            <AnimatePresence mode="wait">

              {activeTab === 'inicio' && (
                <motion.div
                  key="tab-inicio"
                  className="tab-pane-content"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                >
                  <motion.div
                    className="card shadow-card card-gradient-light"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: 'easeOut', delay: 0.05 }}
                  >
                    <div className="card-header-row">
                      <span className="card-label-tag">CRÉDITO DISPONIBLE</span>
                      <div className="card-icon-wrapper purple-bg">

                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#251886" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-wallet">
                          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                          <path d="M17 8v-3a1 1 0 0 0 -1 -1h-10a2 2 0 0 0 0 4h12a1 1 0 0 1 1 1v3m0 4v3a1 1 0 0 1 -1 1h-12a2 2 0 0 1 -2 -2v-12" />
                          <path d="M20 12v4h-4a2 2 0 0 1 0 -4h4" />
                        </svg>
                      </div>
                    </div>
                    <div className="card-value-display font-large-title">
                      {formatPesos(cupoDisponible)}
                      <span className="decimal-cents">,00</span>
                    </div>
                  </motion.div>

                  <motion.div
                    className="card shadow-card card-gradient-purple deuda-total"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: 'easeOut', delay: 0.12 }}
                  >
                    <div className="card-header-row" >
                      <span className="card-label-tag text-purple-dark">DEUDA TOTAL</span>
                      <span className="badge-status-pill purple-badge">Vence el 5 de Julio</span>
                    </div>
                    <div className="card-value-display font-large-title text-purple-dark mb-3">
                      {formatPesos(cupoUsado)}
                      <span className="decimal-cents">,00</span>
                    </div>
                    <motion.button
                      className="btn btn-primary-pill"
                      onClick={openPayQuota}
                      whileTap={{ scale: 0.96 }}
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                    >
                      <span>PAGAR MI CUOTA</span>
                      <span className="arrow-btn-icon">→</span>
                    </motion.button>
                  </motion.div>

                  <motion.div
                    className="providers-section-header"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.18, duration: 0.3 }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" width="16" height="16" className="provider-heading-icon">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 0 0 3.75-.615 3.001 3.001 0 0 0 3.75.615m-7.5 0V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v1.849M3.75 9.349a3.001 3.001 0 0 1 3.75-.615 3.001 3.001 0 0 1 3.75.615m0 0a3.001 3.001 0 0 0 3.75-.615 3.001 3.001 0 0 0 3.75.615m0 0V5.25" />
                    </svg>
                    <span>PROVEEDORES DISPONIBLES PARA PAGAR</span>
                  </motion.div>

                  <motion.div
                    className="provider-list-item-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: 'easeOut', delay: 0.22 }}
                  >
                    <div className="provider-logo-wrapper">
                      <img src="/Alpina.png" alt="Alpina" className="provider-logo-img" />
                    </div>
                    <div className="provider-info-details">
                      <h3 className="provider-name-title">Alpina Productos Alimenticios S.A</h3>
                      {totalAlpinaAdeudado > 0 ? (
                        <p className="provider-debt-summary">Facturas pendientes: {invoices.length} • Total: {formatPesos(totalAlpinaAdeudado)}</p>
                      ) : (
                        <p className="provider-debt-summary no-debt-msg">Sin facturas pendientes de pago</p>
                      )}
                    </div>

                    <motion.button
                      className="btn btn-secondary-outline-pill"
                      onClick={openAlpinaInvoices}
                      whileTap={{ scale: 0.94 }}
                      whileHover={{ scale: 1.04 }}
                      transition={{ type: 'spring', stiffness: 380, damping: 20 }}
                    >
                      PAGAR FACTURA
                    </motion.button>
                  </motion.div>

                  <motion.div
                    className="providers-section-header mt-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.25, duration: 0.3 }}
                  >
                    <span>Tus Llaves disponibles para pagos:</span>
                  </motion.div>

                  <motion.div
                    className="provider-list-item-card breb-llaves"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: 'easeOut', delay: 0.28 }}
                  >
                    <div className="llaves-container">
                      {/* Nequi Llave */}
                      <div className="llave-item">
                        <div className="llave-brand">
                          <div className="llave-icon-placeholder"></div>
                          <span className="llave-brand-name">NEQUI</span>
                        </div>
                        <div className="llave-details">
                          <span className="llave-label">Llave</span>
                          <div className="llave-value">
                            71379175
                          </div>
                        </div>
                      </div>

                      {/* Banco de Bogota Llave */}
                      <div className="llave-item">
                        <div className="llave-brand">
                          <div className="llave-icon-placeholder"></div>
                          <div className="llave-brand-name-group">
                            <div className="llave-bank-icon">B</div>
                            <span className="llave-bank-name">Banco de Bogotá</span>
                          </div>
                        </div>
                        <div className="llave-details">
                          <span className="llave-label">Llave</span>
                          <div className="llave-value">
                            71379175
                          </div>
                        </div>
                      </div>

                      <div className="llave-action">
                        Adicionar o Modificar Llaves
                      </div>
                    </div>
                  </motion.div>

                </motion.div>
              )}

              {activeTab === 'movimientos' && (
                <motion.div
                  key="tab-movimientos"
                  className="tab-pane-content"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                >
                  <div className="card shadow-card">
                    <div className="card-header-row">
                      <span className="card-label-tag">Cupo disponible</span>
                      <div className="card-icon-wrapper bg-gray-100">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" width="20" height="20">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
                        </svg>
                      </div>
                    </div>
                    <div className="card-value-display font-medium-title text-indigo mb-2">
                      {formatPesos(cupoDisponible)}
                      <span className="decimal-cents">,00</span>
                    </div>

                    <div className="cupo-progress-section">
                      <div className="cupo-progress-labels">
                        <span>Cupo usado</span>
                        <strong>{formatPesos(cupoUsado)} de {formatPesos(cupoTotal)}</strong>
                      </div>
                      <div className="progress-bar-container">
                        <div
                          className="progress-bar-fill bg-purple"
                          style={{ width: `${(cupoUsado / cupoTotal) * 100}%` }}
                        ></div>
                      </div>
                    </div>

                    <button className="btn btn-primary-pill w-full mt-3" onClick={openPayQuota}>
                      <span>PAGAR MI CUOTA</span>
                      <span className="arrow-btn-icon">→</span>
                    </button>
                  </div>

                  <div className="movements-list-section">
                    <h3 className="section-title">Movimientos</h3>

                    {movements.length === 0 ? (
                      <div className="empty-movements-msg">No hay movimientos registrados.</div>
                    ) : (
                      <div className="movements-card-list">
                        {movements.map((mov) => (
                          <div key={mov.id} className="movement-list-item">
                            <div className="movement-left-details">
                              <span className="movement-item-date">
                                <strong>Fecha:</strong> {new Date(mov.fechaHora).toLocaleDateString('es-CO')}
                              </span>
                              <span className="movement-item-desc">
                                <strong>Descripción:</strong> {mov.descripcion}
                              </span>
                              {mov.idTipoMovimiento === 1 ? (
                                <>
                                  <span className="movement-item-sub">
                                    <strong>Pago crédito:</strong> {mov.fechaPagoProgramado ? new Date(mov.fechaPagoProgramado).toLocaleDateString('es-CO') : ''}
                                  </span>
                                  <span className="movement-item-sub">
                                    <strong>Factura Alpina:</strong> {mov.nroFacturaAlpina}
                                  </span>
                                  <span className="movement-item-sub">
                                    <strong>Tel. Transportista:</strong> {mov.telefonoTransportista}
                                  </span>
                                </>
                              ) : (
                                <>
                                  <span className="movement-item-sub">
                                    <strong>Abono capital:</strong> {formatPesos(mov.monto)}
                                  </span>
                                  <span className="movement-item-sub">
                                    <strong>Intereses:</strong> {formatPesos(mov.intereses || 0)}
                                  </span>
                                  <span className="movement-item-sub">
                                    <strong>Seguros:</strong> {formatPesos(mov.fees || 0)}
                                  </span>
                                </>
                              )}
                            </div>
                            <div className={`movement-right-amount ${mov.idTipoMovimiento === 2 ? 'amount-positive' : 'amount-negative'}`}>
                              {mov.idTipoMovimiento === 2
                                ? `+${formatPesos((mov.monto || 0) + (mov.intereses || 0) + (mov.fees || 0))}`
                                : `-${formatPesos(mov.monto)}`
                              }
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                </motion.div>
              )}

              {activeTab === 'credito' && (
                <motion.div
                  key="tab-credito"
                  className="tab-pane-content"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                >
                  <div className="card shadow-card">
                    <h3 className="section-title text-indigo text-left mb-3">Tu Línea de Crédito</h3>
                    <div className="credit-info-table">
                      <div className="info-table-row">
                        <span>Cupo total aprobado:</span>
                        <strong>{formatPesos(cupoTotal)}</strong>
                      </div>
                      <div className="info-table-row">
                        <span>Cupo utilizado:</span>
                        <strong className="text-red">{formatPesos(cupoUsado)}</strong>
                      </div>
                      <div className="info-table-row">
                        <span>Cupo disponible:</span>
                        <strong className="text-green">{formatPesos(cupoDisponible)}</strong>
                      </div>
                      <div className="info-table-row">
                        <span>Tasa Efectiva Anual (TEA):</span>
                        <strong>28.50 %</strong>
                      </div>
                      <div className="info-table-row">
                        <span>Frecuencia de abonos:</span>
                        <strong>Quincenal (15 días)</strong>
                      </div>
                      <div className="info-table-row">
                        <span>Fecha límite de pago:</span>
                        <strong>5 de Julio 2026</strong>
                      </div>
                    </div>
                  </div>

                  <div className="card info-notes-card mt-3">
                    <div className="notes-header">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" width="18" height="18" className="text-indigo">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 111.063.852l-.708 2.836a.75.75 0 001.063.852l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
                      </svg>
                      <strong>Información Importante</strong>
                    </div>
                    <p className="notes-body-text">
                      Tu cupo de crédito se restablece automáticamente a los minutos de realizar un pago exitoso a través de PSE o reportar tu pago en corresponsales autorizados. Mantén tus cuotas al día para evitar bloqueos por mora y cobros adicionales de intereses.
                    </p>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

          {/* Bottom Tab Navigation Bar */}
          <div className="app-bottom-navbar">
            <button
              className={`navbar-tab-item ${activeTab === 'inicio' ? 'active-tab' : ''}`}
              onClick={() => setActiveTab('inicio')}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-home">
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M5 12l-2 0l9 -9l9 9l-2 0" />
                <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7" />
                <path d="M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6" />
              </svg>
              <span>Inicio</span>
            </button>
            <button
              className={`navbar-tab-item ${activeTab === 'movimientos' ? 'active-tab' : ''}`}
              onClick={() => setActiveTab('movimientos')}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-receipt">
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M5 21v-16a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v16l-3 -2l-2 2l-2 -2l-2 2l-2 -2l-3 2m4 -14h6m-6 4h6m-2 4h2" />
              </svg>
              <span>Movimientos</span>
            </button>
            <button
              className={`navbar-tab-item ${activeTab === 'credito' ? 'active-tab' : ''}`}
              onClick={() => setActiveTab('credito')}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-chart-bar-popular">
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M3 13a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -6" />
                <path d="M9 9a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -10" />
                <path d="M15 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -14" />
                <path d="M4 20h14" />
              </svg>
              <span>Crédito</span>
            </button>
          </div>
        </div>
      </div>
    </div >
  );
};
