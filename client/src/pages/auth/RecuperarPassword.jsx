import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';
import { ROUTES } from '../../types';
import Alert from '../../components/common/Alert';

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export default function RecuperarPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [fieldError, setFieldError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setFieldError('');

    if (!email.trim()) {
      setFieldError('El correo es obligatorio.');
      return;
    }
    if (!isValidEmail(email.trim())) {
      setFieldError('Ingresa un correo válido.');
      return;
    }

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 600));
      navigate(ROUTES.RECOVER_SENT, { replace: true, state: { email: email.trim() } });
    } catch {
      setError('No se pudo solicitar la recuperación. Revisa tu conexión e inténtalo de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      panelTitle="Recuperación sin contraseñas temporales"
      panelText="Enviamos un enlace para que configures tu propia contraseña. Nunca compartimos claves provisionales."
    >
      <Link to={ROUTES.LOGIN} className="pc-help" style={{ marginBottom: 16, display: 'inline-block' }}>
        ← Volver al inicio de sesión
      </Link>
      <h1 className="pc-title">Recuperar contraseña</h1>
      <p className="pc-subtitle">
        Te enviaremos un enlace para configurar una nueva contraseña. No compartimos contraseñas temporales.
      </p>

      {error && (
        <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />
      )}

      <form className="pc-card" onSubmit={handleSubmit} noValidate>
        <div className="pc-field">
          <label htmlFor="recover-email" className="pc-label pc-required">Correo electrónico</label>
          <input
            id="recover-email"
            type="email"
            className="pc-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="usuario@clinica.com"
            autoComplete="email"
          />
          {fieldError && <div className="pc-field-error" role="alert">{fieldError}</div>}
        </div>
        <button type="submit" className="pc-btn pc-btn-primary pc-btn-block" disabled={loading}>
          {loading ? 'Enviando…' : 'Enviar enlace'}
        </button>
      </form>
    </AuthLayout>
  );
}
