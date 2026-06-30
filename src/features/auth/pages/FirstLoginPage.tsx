import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Spinner } from '../../../components/ui/spinner/Spinner';
import { fadeInUp, popUpAnimation } from '../../../core/animations/transitions';
import { InputLabel } from '../../../components/ui/input/InputLabel';
import './LoginPage.css';
import './FirstLoginPage.css';

type IdentifierType = 'cedula' | 'phone';

export const FirstLoginPage: React.FC = () => {
  const navigate = useNavigate();

  const [type, setType] = useState<IdentifierType>('cedula');
  const [identifier, setIdentifier] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const label = type === 'cedula' ? 'Número de cédula' : 'Número de teléfono';

  const handleTypeChange = (newType: IdentifierType) => {
    setType(newType);
    setIdentifier('');
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!identifier.trim()) {
      setError(`Por favor ingresa tu ${label.toLowerCase()}.`);
      return;
    }

    setIsSending(true);

    try {
      // TODO: API → POST /auth/otp/send  { identifier, type }
      // const response = await sendOTP({ identifier, type });

      // Simulación — eliminar cuando conectes la API
      await new Promise((res) => setTimeout(res, 1000));

      navigate('/auth/otp', {
        state: { identifier, type },
      });
    } catch {
      setError('No pudimos enviar el código. Intenta de nuevo.');
    } finally {
      setIsSending(false);
    }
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
        </div>


        {error && (
          <motion.div
            className="error-message"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span></span> {error}
          </motion.div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          {/* Tipo de identificador */}
          <motion.div {...fadeInUp} transition={{ delay: 0.1 }}>
            <div className="identifier-toggle" role="group" aria-label="Tipo de identificador">
              <button
                type="button"
                className={`toggle-btn ${type === 'cedula' ? 'active' : ''}`}
                onClick={() => handleTypeChange('cedula')}
              >
                Cédula
              </button>
              <button
                type="button"
                className={`toggle-btn ${type === 'phone' ? 'active' : ''}`}
                onClick={() => handleTypeChange('phone')}
              >
                Teléfono
              </button>
            </div>
          </motion.div>

          {/* Input */}
          <motion.div className="form-group" {...fadeInUp} transition={{ delay: 0.15 }}>
            <InputLabel
              id={type === 'cedula' ? 'cedula' : 'phone'}
              variant={type === 'cedula' ? 'numeric' : 'text'}
              value={identifier}
              onChange={setIdentifier}
              label={label}
            />

            <span className="input-hint">
              Te enviaremos un código de verificación a tu número de WhatsApp
            </span>
          </motion.div>

          {/* Submit */}
          <motion.button
            type="submit"
            className="btn btn-primary auth-submit-btn"
            disabled={isSending}
            whileHover={{ scale: isSending ? 1 : 1.02 }}
            whileTap={{ scale: isSending ? 1 : 0.98 }}
            {...fadeInUp}
            transition={{ delay: 0.2 }}
          >
            {isSending ? (
              <>
                <Spinner size={20} color="#fff" borderColor="rgba(255,255,255,0.2)" />
                <span>Enviando código...</span>
              </>
            ) : (
              <span>Enviar código →</span>
            )}
          </motion.button>
          <a className="auth-switch-link" href="https://enlace-crm.com">¿No tienes cuenta? Registrate aqui</a>
        </form>
      </motion.div>


    </div>
  );
};
