import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Spinner } from '../../../components/ui/spinner/Spinner';
import { fadeInUp, showItem } from '../../../core/animations/transitions';
import './LoginPage.css';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();

  // Estados para el formulario
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError('Por favor, completa todos los campos.');
      return;
    }

    setIsSubmitting(true);

    // Simular autenticación
    setTimeout(() => {
      setIsSubmitting(false);
      // Simular login exitoso e ir al dashboard
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="auth-page">
      <motion.div
        className="auth-card"
        initial={fadeInUp.initial}
        animate={fadeInUp.animate}
        exit={fadeInUp.exit}
        transition={fadeInUp.transition}
      >
        <div className="auth-header">
          <motion.img
            src="/enlaceFiado.png"
            alt="Enlace CRM"
            className="auth-logo"
            initial={showItem.initial}
            animate={showItem.animate}
            transition={showItem.transition}
          />
          <h1 className="auth-title">Iniciar Sesión</h1>
          <p className="auth-subtitle">Ingresa tus credenciales para acceder a Enlace CRM</p>
        </div>

        {error && (
          <motion.div
            className="error-message"
            initial={showItem.initial}
            animate={showItem.animate}
            transition={showItem.transition}
          >
            <span>⚠️</span> {error}
          </motion.div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          <motion.div className="form-group" {...fadeInUp} transition={{ delay: 0.1 }}>
            <label className="form-label" htmlFor="email">
              Correo Electrónico
            </label>
            <input
              type="email"
              id="email"
              placeholder="tu@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isSubmitting}
              required
            />
          </motion.div>

          <motion.div className="form-group" {...fadeInUp} transition={{ delay: 0.15 }}>
            <label className="form-label" htmlFor="password">
              Contraseña
            </label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isSubmitting}
                required
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
              >
                {showPassword ? 'Ocultar' : 'Mostrar'}
              </button>
            </div>
          </motion.div>

          <motion.div className="auth-options" {...fadeInUp} transition={{ delay: 0.2 }}>
            <label className="remember-me">
              <input type="checkbox" id="remember" disabled={isSubmitting} />
              <span>Recordarme</span>
            </label>
            <a href="#forgot" className="forgot-password-link" onClick={(e) => e.preventDefault()}>
              ¿Olvidaste tu contraseña?
            </a>
          </motion.div>

          <motion.button
            type="submit"
            className="btn btn-primary auth-submit-btn"
            disabled={isSubmitting}
            whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
            whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
            {...fadeInUp}
            transition={{ delay: 0.25 }}
          >
            {isSubmitting ? (
              <>
                <Spinner size={20} color="#ffffff" borderColor="rgba(255, 255, 255, 0.2)" />
                <span>Cargando...</span>
              </>
            ) : (
              <span>Ingresar</span>
            )}
          </motion.button>
        </form>

        <motion.div
          className="auth-footer"
          {...fadeInUp}
          transition={{ delay: 0.3 }}
        >
          <span>¿No tienes cuenta? </span>
          <Link to="/auth/register">Registrarme</Link>
        </motion.div>
      </motion.div>
    </div>
  );
};
