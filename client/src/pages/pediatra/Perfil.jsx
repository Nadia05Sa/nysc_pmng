import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { userService } from '../../services';
import { Alert, LoadingState, StatusBadge } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';
import { ROUTES } from '../../types';

export default function Perfil() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    userService.getProfile()
      .then((data) => {
        if (mounted) setProfile(data);
      })
      .catch((err) => {
        if (mounted) setError(err.message || 'No se pudo cargar el perfil');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate(ROUTES.WELCOME, { replace: true });
  };

  if (loading) return <LoadingState message="Cargando perfil…" />;
  const p = profile || user || {};

  return (
    <div>
      <PageHeader title="Perfil" subtitle="Preferencias, notificaciones, privacidad y seguridad" />
      {error && <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />}

      <div className="pc-card" style={{ marginBottom: 12 }}>
        <strong>{p.nombre || p.correo || 'Pediatra'}</strong>
        <div className="pc-help" style={{ marginTop: 6 }}>{p.correo}</div>
        <div style={{ marginTop: 10, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <span className="pc-badge">Pediatra</span>
          <StatusBadge status={p.estado || 'activa'} />
        </div>
      </div>

      <div className="pc-list">
        <div className="pc-list-item"><span>Notificaciones de agenda</span><span className="pc-badge">Activas</span></div>
        <div className="pc-list-item"><span>Privacidad</span><span className="pc-help">Solo pacientes autorizados</span></div>
        <div className="pc-list-item"><span>Seguridad</span><span className="pc-help">Sesión con cuenta autenticada</span></div>
      </div>

      <div className="pc-actions">
        <button type="button" className="pc-btn pc-btn-danger pc-btn-block" onClick={handleLogout}>
          Cerrar sesión
        </button>
      </div>
    </div>
  );
}
