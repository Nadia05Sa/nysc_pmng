import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import AuthLayout from '../../components/layout/AuthLayout';
import { ROUTES } from '../../types';
import Alert from '../../components/common/Alert';

function homeForRole(role) {
  if (role === 'PEDIATRA') return ROUTES.PEDIATRA_HOME;
  if (role === 'ADMIN' || role === 'ADMINISTRADOR') return ROUTES.ADMIN_HOME;
  return ROUTES.TUTOR_HOME;
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

function LockIcon({ className }) {
  return (
    <svg className={className} {...iconProps}>
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
      <path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5M12 14.5v2" />
    </svg>
  );
}

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const next = {};
    if (!email.trim()) next.email = 'El correo es obligatorio.';
    else if (!isValidEmail(email.trim())) next.email = 'Ingresa un correo válido.';
    if (!password) next.password = 'La contraseña es obligatoria.';
    setFieldErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    if (!validate()) return;

    setLoading(true);
    try {
      const data = await login({ correo: email.trim(), password });
      navigate(homeForRole(data.role || data.rol), { replace: true });
    } catch {
      setError('Correo o contraseña incorrectos. Verifica tus datos e inténtalo de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <section className="pc-auth-card" aria-labelledby="login-title">
        <p className="pc-auth-pill">
          <LockIcon />
          Bienvenido de nuevo
        </p>
        <h1 id="login-title" className="pc-auth-card__title">Inicia sesión</h1>
        <p className="pc-auth-card__subtitle">Accede a tu cuenta para continuar con PediControl.</p>

        {error && (
          <Alert
            message={error}
            variant="danger"
            dismissible
            onDismiss={() => setError('')}
          />
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="pc-field">
            <label htmlFor="email" className="pc-label pc-required">Correo electrónico</label>
            <div className="pc-auth-input">
              <svg className="pc-auth-input__icon" {...iconProps}>
                <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
                <path d="M4.5 7l7.5 6 7.5-6" />
              </svg>
              <input
                id="email"
                type="email"
                className="pc-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu.correo@ejemplo.com"
                autoComplete="email"
                aria-invalid={fieldErrors.email ? true : undefined}
              />
            </div>
            {fieldErrors.email && <div className="pc-field-error" role="alert">{fieldErrors.email}</div>}
          </div>

          <div className="pc-field">
            <label htmlFor="password" className="pc-label pc-required">Contraseña</label>
            <div className="pc-auth-input pc-auth-input--toggle">
              <LockIcon className="pc-auth-input__icon" />
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                className="pc-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••"
                autoComplete="current-password"
                aria-invalid={fieldErrors.password ? true : undefined}
              />
              <button
                type="button"
                className="pc-auth-input__toggle"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                aria-pressed={showPassword}
              >
                <svg {...iconProps}>
                  <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
                  <circle cx="12" cy="12" r="3" />
                  {!showPassword && <path d="M4 4l16 16" />}
                </svg>
              </button>
            </div>
            {fieldErrors.password && <div className="pc-field-error" role="alert">{fieldErrors.password}</div>}
          </div>

          <button type="submit" className="pc-auth-submit" disabled={loading}>
            {loading ? 'Ingresando…' : 'Iniciar sesión'}
            {!loading && (
              <svg {...iconProps}>
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            )}
          </button>
        </form>

        <div className="pc-auth-separator">
          <Link to={ROUTES.RECOVER}>¿Olvidaste tu contraseña?</Link>
        </div>

        <p className="pc-auth-note">
          <svg {...iconProps}>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 11v5M12 8h.01" />
          </svg>
          Protegemos tu información. No compartimos tus datos con terceros.
        </p>
      </section>
    </AuthLayout>
  );
}
