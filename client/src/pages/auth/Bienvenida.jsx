import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import AuthLayout from '../../components/layout/AuthLayout';
import { DEMO_ACCOUNTS, ROUTES } from '../../types';

const PROFILES = [
  {
    key: 'pediatra',
    title: 'Pediatra',
    detalle: 'Dra. Mariana López · Clínica Armonía',
    informacion: 'Pacientes, consultas, crecimiento, vacunas y agenda',
    action: 'Entrar como pediatra',
    primary: true,
  },
  {
    key: 'tutor',
    title: 'Tutor',
    detalle: 'Laura García · Vínculo autorizado',
    informacion: 'Consulta información y citas de Sofía',
    action: 'Entrar como tutor',
    primary: false,
  },
  {
    key: 'admin',
    title: 'Administrador',
    detalle: 'Ana Martínez · Administración',
    informacion: 'Usuarios y consultorios, sin acceso clínico',
    action: 'Entrar como administrador',
    primary: false,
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
    <AuthLayout>
      <span className="pc-badge pc-badge-spaced">Demostración · Datos ficticios</span>
      <h1 className="pc-title-display">Bienvenido a PediControl</h1>
      <p className="pc-subtitle">Selecciona tu perfil para explorar la demostración.</p>

      <div className="pc-welcome-list">
        {PROFILES.map((profile) => (
          <div key={profile.key}>
            <div className="pc-card pc-profile-card">
              <p className="pc-profile-card__title">{profile.title}</p>
              <p className="pc-meta">{profile.detalle}</p>
              <p className="pc-meta">{profile.informacion}</p>
            </div>
            <button
              type="button"
              className={`pc-btn ${profile.primary ? 'pc-btn-primary' : 'pc-btn-secondary'} pc-btn-block`}
              onClick={() => exploreDemo(profile.key)}
              disabled={Boolean(loadingKey)}
            >
              {loadingKey === profile.key ? 'Abriendo…' : profile.action}
            </button>
          </div>
        ))}

        <Link to={ROUTES.LOGIN} className="pc-btn pc-btn-secondary pc-btn-block">
          Ya tengo una cuenta
        </Link>
      </div>
    </AuthLayout>
  );
}
