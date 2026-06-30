import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Spinner } from '../../../components/ui/spinner/Spinner';
import { fadeInUp, popUpAnimation } from '../../../core/animations/transitions';
import './LoginPage.css'; // Reusamos los estilos de auth card

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name || !email || !password) {
      setError('Por favor, completa todos los campos.');
      return;
    }

    setIsSubmitting(true);

    // Simular registro y redirección
    setTimeout(() => {
      setIsSubmitting(false);
      navigate('/auth/login');
    }, 1500);
  };

  return (
    <div className="auth-page">
      <motion.div
        className="auth-card"
        initial={popUpAnimation.initial}
        animate={popUpAnimation.animate}
        exit={popUpAnimation.exit}
        transition={popUpAnimation.transition}
      >
        <div className="auth-header">
          <motion.img
            src="/enlaceFiado.png"
            alt="Enlace CRM"
            className="auth-logo"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.3 }}
          />
          <h1 className="auth-title">Crear Cuenta</h1>
          <p className="auth-subtitle">Regístrate para comenzar a usar Enlace CRM</p>
        </div>

        {error && (
          <motion.div
            className="error-message"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span>⚠️</span> {error}
          </motion.div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          <motion.div className="form-group" {...fadeInUp} transition={{ delay: 0.1 }}>
            <label className="form-label" htmlFor="name">
              Nombre Completo
            </label>
            <input
              type="text"
              id="name"
              placeholder="Tu nombre"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isSubmitting}
              required
            />
          </motion.div>

          <motion.div className="form-group" {...fadeInUp} transition={{ delay: 0.15 }}>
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

          <motion.div className="form-group" {...fadeInUp} transition={{ delay: 0.2 }}>
            <label className="form-label" htmlFor="password">
              Contraseña
            </label>
            <input
              type="password"
              id="password"
              placeholder="Mínimo 8 caracteres"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isSubmitting}
              required
            />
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
                <span>Registrando...</span>
              </>
            ) : (
              <span>Registrarse</span>
            )}
          </motion.button>
        </form>

        <motion.div
          className="auth-footer"
          {...fadeInUp}
          transition={{ delay: 0.3 }}
        >
          <span>¿Ya tienes cuenta? </span>
          <Link to="/auth/login">Iniciar Sesión</Link>
        </motion.div>
      </motion.div>
    </div>
  );
};
