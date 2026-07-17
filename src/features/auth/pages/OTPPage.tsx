import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Spinner } from '../../../components/ui/spinner/Spinner';
import { useAuth } from '../../../core/auth/AuthContext';
import { fadeInUp, popUpAnimation } from '../../../core/animations/transitions';
import './LoginPage.css';
import './OTPPage.css';

const OTP_LENGTH = 6;
const COUNTDOWN_SECONDS = 60;

interface OTPLocationState {
  identifier: string;
  type: 'cedula' | 'phone';
}

export const OTPPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const state = location.state as OTPLocationState | null;

  // Si alguien llega aquí sin state, volver al inicio
  useEffect(() => {
    if (!state?.identifier) {
      navigate('/auth/first-login', { replace: true });
    }
  }, [state, navigate]);

  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS);
  const [isResending, setIsResending] = useState(false);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // ── Countdown ──────────────────────────────────────────────────────────────
  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  // ── Verificar OTP ──────────────────────────────────────────────────────────
  const verifyCode = useCallback(
    async (_code: string) => {
      setIsVerifying(true);
      setError(null);

      try {
        // TODO: API → POST /auth/otp/verify  { identifier: state.identifier, code }
        // const response = await verifyOTP({ identifier: state!.identifier, code });
        // const { name, token, id, status } = response.data;

        // Simulación — eliminar cuando conectes la API
        await new Promise((res) => setTimeout(res, 1200));

        // Simula datos que devolvería tu API
        login({
          name: 'Usuario',   // TODO: reemplazar con response.data.name
          token: 'mock-jwt-token', // TODO: reemplazar con response.data.token
          id: '001',             // TODO: reemplazar con response.data.id
          status: 'active',      // TODO: reemplazar con response.data.status
        });

        navigate('/dashboard', { replace: true });
      } catch {
        setError('Código incorrecto. Verifica e intenta de nuevo.');
        setDigits(Array(OTP_LENGTH).fill(''));
        inputRefs.current[0]?.focus();
      } finally {
        setIsVerifying(false);
      }
    },
    [login, navigate, state],
  );

  // ── Auto-submit al completar 6 dígitos ────────────────────────────────────
  useEffect(() => {
    const code = digits.join('');
    if (code.length === OTP_LENGTH && !digits.includes('')) {
      verifyCode(code);
    }
  }, [digits, verifyCode]);

  // ── Manejo de inputs ───────────────────────────────────────────────────────
  const handleChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const newDigits = [...digits];
    newDigits[index] = digit;
    setDigits(newDigits);

    if (digit && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH);
    if (!pasted) return;
    const newDigits = [...digits];
    pasted.split('').forEach((d, i) => {
      if (i < OTP_LENGTH) newDigits[i] = d;
    });
    setDigits(newDigits);
    const nextEmpty = newDigits.findIndex((d) => !d);
    const focusIndex = nextEmpty === -1 ? OTP_LENGTH - 1 : nextEmpty;
    inputRefs.current[focusIndex]?.focus();
  };

  // ── Reenviar OTP ──────────────────────────────────────────────────────────
  const handleResend = async () => {
    setIsResending(true);
    setError(null);

    try {
      // TODO: API → POST /auth/otp/send  { identifier: state.identifier, type: state.type }
      await new Promise((res) => setTimeout(res, 800));
      setCountdown(COUNTDOWN_SECONDS);
      setDigits(Array(OTP_LENGTH).fill(''));
      inputRefs.current[0]?.focus();
    } catch {
      setError('No se pudo reenviar el código. Intenta de nuevo.');
    } finally {
      setIsResending(false);
    }
  };

  const maskedIdentifier =
    state?.identifier
      ? `${state.identifier.slice(0, 3)}•••${state.identifier.slice(-2)}`
      : '';

  const countdownLabel = `0:${countdown.toString().padStart(2, '0')}`;

  if (!state?.identifier) return null;

  return (
    <div className="auth-page">
      <motion.div
        className="auth-card"
        initial={popUpAnimation.initial}
        animate={popUpAnimation.animate}
        exit={popUpAnimation.exit}
        transition={popUpAnimation.transition}
      >
        {/* Botón atrás */}
        <motion.button
          type="button"
          className="back-link"
          onClick={() => navigate('/auth/first-login')}
          {...fadeInUp}
          transition={{ delay: 0.05 }}
        >
          ← Volver
        </motion.button>

        {/* Header */}
        <div className="auth-header">
          <motion.img
            src="/enlaceFiado.png"
            alt="Enlace CRM"
            className="auth-logo"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.25 }}
          />
          <h1 className="auth-title">Código de verificación</h1>
          <p className="otp-recipient">
            Código enviado a <strong>{maskedIdentifier}</strong>
          </p>
        </div>

        {/* Error */}
        {error && (
          <motion.div
            className="error-message"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span>⚠️</span> {error}
          </motion.div>
        )}

        {/* Cajas OTP */}
        <motion.div
          className="otp-digits"
          {...fadeInUp}
          transition={{ delay: 0.15 }}
          onPaste={handlePaste}
        >
          {digits.map((digit, i) => (
            <input
              key={i}
              ref={(el) => { inputRefs.current[i] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              className={`otp-input ${digit ? 'filled' : ''}`}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              disabled={isVerifying}
              autoFocus={i === 0}
              aria-label={`Dígito ${i + 1} del código`}
            />
          ))}
        </motion.div>

        {/* Spinner de verificación */}
        {isVerifying && (
          <motion.div
            style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Spinner size={28} />
          </motion.div>
        )}

        {/* Countdown / Reenviar */}
        <motion.div
          className="otp-countdown"
          {...fadeInUp}
          transition={{ delay: 0.2 }}
        >
          {countdown > 0 ? (
            <span>Reenviar código en <span>{countdownLabel}</span></span>
          ) : (
            <button
              type="button"
              className="resend-btn"
              onClick={handleResend}
              disabled={isResending}
            >
              {isResending ? 'Reenviando...' : 'Reenviar código'}
            </button>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
};
