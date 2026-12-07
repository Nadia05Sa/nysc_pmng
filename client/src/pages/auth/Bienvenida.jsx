import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import AuthLayout from '../../components/layout/AuthLayout';
import { DEMO_ACCOUNTS, ROUTES } from '../../types';

const PROFILES = [
  {
    key: 'pediatra',
    title: 'Pediatra',
    description: 'Gestiona pacientes, consultas, crecimiento, vacunas y agenda del consultorio.',
  },
  {
    key: 'tutor',
    title: 'Tutor',
    description: 'Consulta el seguimiento de tus hijos, citas y registros autorizados.',
  },
  {
    key: 'admin',
    title: 'Administrador',
    description: 'Administra usuarios, consultorios, verificaciones e incidencias.',
  },
];

export default function Bienvenida() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loadingKey, setLoadingKey] = useState('');

  const exploreDemo = async (key) => {
    const account = DEMO_ACCOUNTS[key];
    if (!account || loadingKey) return;
    setLoadingKey(key);
    try {
      const data = await login({ correo: account.correo, password: account.password });
      const role = data.role || data.rol;
      if (role === 'PEDIATRA') navigate(ROUTES.PEDIATRA_HOME, { replace: true });
      else if (role === 'ADMIN' || role === 'ADMINISTRADOR') navigate(ROUTES.ADMIN_HOME, { replace: true });
      else navigate(ROUTES.TUTOR_HOME, { replace: true });
    } catch {
      navigate(`${ROUTES.LOGIN}?demo=${key}`);
    } finally {
      setLoadingKey('');
    }
  };

  return (
    <AuthLayout
      panelTitle="Una sola plataforma, dos presentaciones"
      panelText="En móvil usas navegación inferior. En web, un menú lateral y paneles más amplios, con los mismos permisos y datos."
    >
      <div style={{ marginBottom: 28 }}>
        <p className="pc-role-chip" style={{ marginBottom: 16 }}>PWA · Web</p>
        <h1 className="pc-title">PediControl</h1>
        <p className="pc-subtitle">
          Seguimiento pediátrico y gestión de consultorios, con una interfaz clara y calmada.
        </p>
      </div>

      <div className="pc-demo-banner" role="note">
        La demostración usa <strong>datos ficticios</strong>. En el acceso real, el perfil depende de la cuenta autenticada.
      </div>

      <h2 className="pc-section-title">Explorar perfiles</h2>
      <div className="pc-list" style={{ marginBottom: 20 }}>
        {PROFILES.map((profile) => (
          <button
            key={profile.key}
            type="button"
            className="pc-list-item"
            onClick={() => exploreDemo(profile.key)}
            disabled={Boolean(loadingKey)}
            style={{ textAlign: 'left', cursor: 'pointer', width: '100%' }}
          >
            <div>
              <strong style={{ display: 'block', marginBottom: 4 }}>{profile.title}</strong>
              <span className="pc-help">
                {loadingKey === profile.key ? 'Abriendo demostración…' : profile.description}
              </span>
            </div>
            <span aria-hidden="true" style={{ color: 'var(--pc-primary)' }}>→</span>
          </button>
        ))}
      </div>

      <div className="pc-actions">
        <Link to={ROUTES.LOGIN} className="pc-btn pc-btn-primary pc-btn-block">
          Iniciar sesión
        </Link>
        <Link to={ROUTES.RECOVER} className="pc-btn pc-btn-outline pc-btn-block">
          Recuperar contraseña
        </Link>
      </div>
    </AuthLayout>
  );
}
