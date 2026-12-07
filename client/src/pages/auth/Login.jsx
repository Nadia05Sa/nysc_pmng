import { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import AuthLayout from '../../components/layout/AuthLayout';
import { DEMO_ACCOUNTS, ROUTES } from '../../types';
import Alert from '../../components/common/Alert';

function homeForRole(role) {
  if (role === 'PEDIATRA') return ROUTES.PEDIATRA_HOME;
  if (role === 'ADMIN' || role === 'ADMINISTRADOR') return ROUTES.ADMIN_HOME;
  return ROUTES.TUTOR_HOME;
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export default function Login() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const demoKey = params.get('demo');
  const demoAccount = DEMO_ACCOUNTS[demoKey];
  const { login } = useAuth();

  const [email, setEmail] = useState(demoAccount?.correo || '');
  const [password, setPassword] = useState(demoAccount?.password || '');
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const demoNote = useMemo(() => {
    if (!demoAccount) return '';
    return `Demo ${demoAccount.label}: se rellenaron credenciales de prueba. Los datos son ficticios.`;
  }, [demoAccount]);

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
    <AuthLayout
      panelTitle="Acceso seguro por cuenta"
      panelText="El rol no se elige libremente: depende de la cuenta autenticada. Explora la demo solo con credenciales ficticias."
    >
      <Link to={ROUTES.WELCOME} className="pc-help" style={{ marginBottom: 16, display: 'inline-block' }}>
        ← Volver
      </Link>
      <h1 className="pc-title">Iniciar sesión</h1>
      <p className="pc-subtitle">Accede con tu cuenta. El perfil se asigna según tus permisos.</p>

      {demoNote && (
        <div className="pc-demo-banner" role="note">{demoNote}</div>
      )}

      {error && (
        <Alert
          message={error}
          variant="danger"
          dismissible
          onDismiss={() => setError('')}
        />
      )}

      <form className="pc-card" onSubmit={handleSubmit} noValidate>
        <div className="pc-field">
          <label htmlFor="email" className="pc-label pc-required">Correo electrónico</label>
          <input
            id="email"
            type="email"
            className="pc-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="usuario@clinica.com"
            autoComplete="email"
            aria-invalid={fieldErrors.email ? true : undefined}
          />
          {fieldErrors.email && <div className="pc-field-error" role="alert">{fieldErrors.email}</div>}
        </div>

        <div className="pc-field">
          <label htmlFor="password" className="pc-label pc-required">Contraseña</label>
          <input
            id="password"
            type="password"
            className="pc-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            autoComplete="current-password"
            aria-invalid={fieldErrors.password ? true : undefined}
          />
          {fieldErrors.password && <div className="pc-field-error" role="alert">{fieldErrors.password}</div>}
        </div>

        <button type="submit" className="pc-btn pc-btn-primary pc-btn-block" disabled={loading}>
          {loading ? 'Ingresando…' : 'Ingresar'}
        </button>
      </form>

      <div className="pc-actions" style={{ marginTop: 16 }}>
        <Link to={ROUTES.RECOVER} className="pc-btn pc-btn-secondary pc-btn-block">
          Olvidé mi contraseña
        </Link>
        <Link to={ROUTES.WELCOME} className="pc-btn pc-btn-outline pc-btn-block">
          Explorar perfiles de demostración
        </Link>
      </div>
    </AuthLayout>
  );
}
