import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { minorService } from '../../services';
import { Alert, EmptyState, LoadingState, StatusBadge } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';
import { ROUTES } from '../../types';

export default function Menores() {
  const navigate = useNavigate();
  const [minores, setMinores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    minorService.list()
      .then((data) => setMinores(Array.isArray(data) ? data : data.data || []))
      .catch((err) => setError(err.message || 'No se pudieron cargar los menores'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingState message="Cargando menores…" />;

  return (
    <div>
      <PageHeader
        title="Mis hijos"
        subtitle="Menores con vínculo autorizado"
        action={
          <button
            type="button"
            className="pc-btn pc-btn-primary"
            style={{ minHeight: 44, padding: '8px 12px' }}
            onClick={() => navigate(ROUTES.TUTOR_MINOR_NEW)}
          >
            Registrar
          </button>
        }
      />

      {error && <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />}

      {minores.length === 0 ? (
        <EmptyState
          title="No hay menores registrados"
          message="Aún no has vinculado ningún menor."
          action={() => navigate(ROUTES.TUTOR_MINOR_NEW)}
          actionLabel="Registrar menor"
        />
      ) : (
        <div className="pc-cards-grid">
          {minores.map((minor) => (
            <div key={minor.id} className="pc-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <strong>{minor.nombre || 'Sin nombre'}</strong>
                <StatusBadge status={minor.estado || 'activo'} />
              </div>
              <div className="pc-help" style={{ marginTop: 6 }}>
                {minor.fechaNacimiento
                  ? `Nacimiento: ${new Date(minor.fechaNacimiento).toLocaleDateString('es-MX')}`
                  : 'Sin fecha de nacimiento'}
              </div>
              <div className="pc-actions-row" style={{ marginTop: 12 }}>
                <button
                  type="button"
                  className="pc-btn pc-btn-primary"
                  onClick={() => navigate(`/tutor/menores/${minor.id}`)}
                >
                  Expediente
                </button>
                <button
                  type="button"
                  className="pc-btn pc-btn-secondary"
                  onClick={() => navigate(ROUTES.TUTOR_CITA_NEW)}
                >
                  Nueva cita
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
