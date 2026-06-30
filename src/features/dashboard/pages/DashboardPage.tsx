import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import Skeleton from '@mui/material/Skeleton';
import { useAuth } from '../../../core/auth/AuthContext';
import { fadeInUp } from '../../../core/animations/transitions';
import './DashboardPage.css';

interface DashboardItem {
  id: string;
  title: string;
  src: string;
  value: string;
  description: string;
}

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<DashboardItem[]>([]);

  useEffect(() => {
    // Simular carga de datos de la API de Enlace CRM
    const timer = setTimeout(() => {
      setItems([
        {
          id: '1',
          title: 'Resumen Mensual',
          src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=210&h=118&fit=crop&q=80',
          description: 'Estadísticas de ventas y leads convertidos en el mes de Junio.',
          value: '$24,500',
        },
        {
          id: '2',
          title: 'Panel de Contactos',
          src: 'https://images.unsplash.com/photo-1552581230-c01528654165?w=210&h=118&fit=crop&q=80',
          description: 'Base de datos de clientes potenciales listos para contacto.',
          value: '142 Leads',
        },
        {
          id: '3',
          title: 'Campañas de WhatsApp',
          src: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=210&h=118&fit=crop&q=80',
          description: 'Resultados y tasas de apertura de los mensajes enviados.',
          value: '94.2% OK',
        },
      ]);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const cardCount = 3;
  const displayItems = loading ? Array(cardCount).fill(null) : items;

  return (
    <div className="dashboard-container">
      {/* Top Navbar */}
      <header className="dashboard-header">
        <div className="header-brand">
          <img src="/enlaceFiado.png" alt="Enlace CRM" className="header-logo" />
          <span className="header-title">Enlace CRM</span>
        </div>

        <div className="header-user-actions">
          <span className="user-welcome">Hola, {user?.name || 'Usuario'}</span>
          <button onClick={handleLogout} className="logout-btn">
            Cerrar Sesión
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-content">
        <div className="dashboard-hero">
          <h1>Resumen del Panel</h1>
          <p>Supervisa el estado y rendimiento de tu CRM en tiempo real.</p>
        </div>

        {/* Dashboard Grid */}
        <div className="dashboard-grid">
          {displayItems.map((item, index) => (
            <motion.div
              className="dashboard-card"
              key={item ? item.id : `skeleton-${index}`}
              initial={fadeInUp.initial}
              animate={fadeInUp.animate}
              exit={fadeInUp.exit}
              transition={fadeInUp.transition}
            >
              <div className="card-image-container">
                {item ? (
                  <img
                    style={{
                      width: 210,
                      height: 118,
                    }}
                    alt={item.title}
                    src={item.src}
                  />
                ) : (
                  <Skeleton
                    variant="rectangular"
                    width={210}
                    height={118}
                    sx={{ bgcolor: 'rgba(255, 255, 255, 0.08)', borderRadius: '12px' }}
                  />
                )}
              </div>
              <div className="card-info">
                <h3 className="card-title">
                  {item ? item.title : <Skeleton width={120} sx={{ bgcolor: 'rgba(255, 255, 255, 0.08)' }} />}
                </h3>
                <div className="card-value">
                  {item ? item.value : <Skeleton width={80} sx={{ bgcolor: 'rgba(255, 255, 255, 0.08)' }} />}
                </div>
                <div className="card-desc">
                  {item ? (
                    item.description
                  ) : (
                    <>
                      <Skeleton width="100%" height={16} sx={{ bgcolor: 'rgba(255, 255, 255, 0.08)' }} />
                      <Skeleton width="60%" height={16} sx={{ bgcolor: 'rgba(255, 255, 255, 0.08)' }} />
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

