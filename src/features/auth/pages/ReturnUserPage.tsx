import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Spinner } from '../../../components/ui/spinner/Spinner';
import { useAuth } from '../../../core/auth/AuthContext';
import { isBiometricAvailable, requestBiometricAuth } from '../../../core/auth/biometrics';
import { fadeInUp, popUpAnimation } from '../../../core/animations/transitions';
import './LoginPage.css';
import './ReturnUserPage.css';

// ── Icono de huella dactilar (SVG inline, sin dependencias) ──────────────────
const FingerprintIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.4}
    stroke="currentColor"
    width={36}
    height={36}
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M7.864 4.243A7.5 7.5 0 0 1 19.5 10.5c0 2.92-.556 5.709-1.568 8.268M5.742 6.364A7.465 7.465 0 0 0 4.5 10.5a7.464 7.464 0 0 1-1.15 3.993m1.989 3.559A11.209 11.209 0 0 0 8.25 10.5a3.75 3.75 0 1 1 7.5 0c0 .527-.021 1.049-.064 1.565M12 10.5a14.94 14.94 0 0 1-3.6 9.75m6.633-4.596a18.666 18.666 0 0 1-2.485 5.33"
    />
  </svg>
);

export const ReturnUserPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [biometricAvailable, setBiometricAvailable] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Inicial: primera letra del nombre para el avatar
  const initial = user?.name?.charAt(0).toUpperCase() ?? '?';

  // Detectar soporte biométrico al montar
  useEffect(() => {
    isBiometricAvailable().then(setBiometricAvailable);
  }, []);

  const handleBiometric = async () => {
    setError(null);
    setIsAuthenticating(true);

    try {
      // TODO: API → GET /auth/biometric/challenge?userId={user.id}
      // const { challenge, credentialId } = await getBiometricChallenge(user!.id);
      //
      // Por ahora usamos valores placeholder — reemplaza con los de tu backend:
      const challenge = 'REPLACE_WITH_BACKEND_CHALLENGE'; // base64url
      const credentialId = undefined; // string base64url o undefined

      const credential = await requestBiometricAuth(challenge, credentialId);

      if (!credential) {
        setError('Verificación cancelada. Intenta de nuevo o usa código.');
        return;
      }

      // TODO: API → POST /auth/biometric/verify  { credential, userId: user.id }
      // const response = await verifyBiometricAssertion(credential, user!.id);
      // Actualizar token si el backend devuelve uno nuevo:
      // login({ ...user!, token: response.data.token });

      navigate('/dashboard', { replace: true });
    } catch {
      setError('No se pudo verificar. Intenta con código.');
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleOTPFallback = () => {
    navigate('/auth/otp', {
      state: { identifier: user?.id ?? '', type: 'cedula' },
    });
  };

  const handleNotMe = () => {
    logout();
    navigate('/auth/first-login', { replace: true });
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
        {/* Avatar + saludo */}
        <div className="welcome-back-header">
          <motion.div>
            <img src="/enlaceFiado.png" alt="Logo" />
          </motion.div>

          <motion.h1 className="welcome-name" {...fadeInUp} transition={{ delay: 0.15 }}>
            Bienvenido de nuevo<br></br>{user?.name}
          </motion.h1>
          <motion.p className="welcome-hint" {...fadeInUp} transition={{ delay: 0.2 }}>
            Verifica tu identidad para continuar
          </motion.p>
        </div>

        {/* Error */}
        {error && (
          <motion.div
            className="error-message"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ marginBottom: '1.5rem' }}
          >
            <span></span> {error}
          </motion.div>
        )}

        {/* Botón biométrico — solo si el dispositivo lo soporta */}
        {biometricAvailable && (
          <motion.div
            className="biometric-section"
            {...fadeInUp}
            transition={{ delay: 0.25 }}
          >
            <motion.button
              type="button"
              className={`biometric-btn ${isAuthenticating ? 'loading' : ''}`}
              onClick={handleBiometric}
              disabled={isAuthenticating}
              whileHover={{ scale: isAuthenticating ? 1 : 1.06 }}
              whileTap={{ scale: isAuthenticating ? 1 : 0.94 }}
              aria-label="Verificar identidad con biometría"
            >
              {isAuthenticating
                ? <Spinner size={32} color="#fff" borderColor="rgba(255,255,255,0.25)" />
                : <FingerprintIcon />}
            </motion.button>
            <span className="biometric-label">
              {isAuthenticating ? 'Verificando...' : 'Face ID / Huella dactilar'}
            </span>
          </motion.div>
        )}

        {/* Divisor */}
        <motion.div
          className="or-divider"
          {...fadeInUp}
          transition={{ delay: 0.3 }}
        >
          {biometricAvailable ? 'o' : 'Ingresa con código de verificación'}
        </motion.div>

        {/* Fallback OTP */}
        <motion.button
          type="button"
          className="btn otp-fallback-btn"
          onClick={handleOTPFallback}
          disabled={isAuthenticating}
          {...fadeInUp}
          transition={{ delay: 0.35 }}
        >
          Ingresar con código
        </motion.button>

        {/* No soy yo */}
        <motion.div
          className="not-you-link"
          {...fadeInUp}
          transition={{ delay: 0.4 }}
        >
          <span>¿No eres {user?.name}?</span>
          <button type="button" onClick={handleNotMe}>
            Cambiar cuenta
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
};
