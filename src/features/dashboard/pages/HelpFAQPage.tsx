import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import './DashboardPage.css';

export const HelpFAQPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedFaqCategory, setSelectedFaqCategory] = useState<string | null>(null);

  const toggleFaqCategory = (cat: string) => {
    if (selectedFaqCategory === cat) {
      setSelectedFaqCategory(null);
    } else {
      setSelectedFaqCategory(cat);
    }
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
              <span>¿Cómo podemos ayudarte?</span>
            </div>
          </div>

          <div className="flow-content-area-scrollable">
            <div className="faq-container-layout">
              <h2 className="faq-main-title">Preguntas frecuentes</h2>
              <p className="faq-subtitle">Selecciona una categoría de ayuda:</p>

              {/* Categoría: Transacciones */}
              <div className="faq-category-card" onClick={() => toggleFaqCategory('transacciones')}>
                <div className="faq-card-left">
                  <h4>Transacciones</h4>
                  <span>¿Cómo realizo mis pagos? y mora</span>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" width="18" height="18" className={`faq-arrow ${selectedFaqCategory === 'transacciones' ? 'rotated' : ''}`}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                </svg>
              </div>

              <AnimatePresence>
                {selectedFaqCategory === 'transacciones' && (
                  <motion.div
                    className="faq-expanded-content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="faq-answer-block">
                      <h5>¿Cómo realizo mis pagos?</h5>
                      <p>Puedes pagar de forma digital desde tu cuenta de cualquier banco (incluido Nequi y Daviplata) a través de PSE, o de forma física en oficinas o corresponsales del Banco W (ej. Efecty).</p>
                    </div>
                    <div className="faq-answer-block">
                      <h5>¿Qué pasa si me atraso en un pago?</h5>
                      <p>Se bloqueará tu cuenta para hacer nuevas utilizaciones de crédito y se aplicarán los intereses moratorios vigentes.</p>
                    </div>
                    <div className="faq-answer-block">
                      <h5>¿Puedo pagar antes del plazo?</h5>
                      <p>Sí, puedes liquidar tu crédito o hacer abonos anticipadamente sin ninguna penalización. Esto libera tu cupo de crédito disponible al instante.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Categoría: Productos */}
              <div className="faq-category-card" onClick={() => toggleFaqCategory('productos')}>
                <div className="faq-card-left">
                  <h4>Manejo de los productos</h4>
                  <span>Tasas de interés, plazos y montos</span>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" width="18" height="18" className={`faq-arrow ${selectedFaqCategory === 'productos' ? 'rotated' : ''}`}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                </svg>
              </div>

              <AnimatePresence>
                {selectedFaqCategory === 'productos' && (
                  <motion.div
                    className="faq-expanded-content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="faq-answer-block">
                      <h5>¿Cuál es el monto mínimo y máximo que puedo utilizar?</h5>
                      <p>El mínimo permitido para pagar facturas es de $10.000 y el máximo depende de tu cupo disponible actual y del saldo de la factura del proveedor.</p>
                    </div>
                    <div className="faq-answer-block">
                      <h5>¿Cuál es el plazo de pago del crédito?</h5>
                      <p>El plazo por defecto es de 14 a 15 días calendario, alineado para coincidir con la rotación de caja de tu tienda.</p>
                    </div>
                    <div className="faq-answer-block">
                      <h5>¿Cuál es la tasa de interés?</h5>
                      <p>Se aplica la tasa autorizada de microcrédito al momento de realizar la transacción. Puedes consultar los detalles actualizados en la sección oficial de tasas del Banco W.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Categoría: General */}
              <div className="faq-category-card" onClick={() => toggleFaqCategory('general')}>
                <div className="faq-card-left">
                  <h4>General</h4>
                  <span>¿Qué es Enlace Fiado?</span>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" width="18" height="18" className={`faq-arrow ${selectedFaqCategory === 'general' ? 'rotated' : ''}`}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                </svg>
              </div>

              <AnimatePresence>
                {selectedFaqCategory === 'general' && (
                  <motion.div
                    className="faq-expanded-content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="faq-answer-block">
                      <h5>¿Qué es Enlace Fiado?</h5>
                      <p>Es un cupo de crédito rotativo de bajo monto diseñado especialmente para tenderos y microempresarios. Te permite abastecer tu negocio y pagar a tus proveedores (ej. Alpina) sin usar efectivo de inmediato.</p>
                    </div>
                    <div className="faq-answer-block">
                      <h5>¿Para qué puedo usar este microcrédito?</h5>
                      <p>Exclusivamente para el pago de mercancía y facturas de fabricantes y distribuidores vinculados a Enlace CRM.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Botón de Soporte de WhatsApp */}
              <a
                href="https://wa.me/573196622476"
                className="whatsapp-support-btn-tile mt-4"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
                  alt="WhatsApp"
                  className="whatsapp-btn-logo"
                />
                <span>Comunícate con nosotros</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
