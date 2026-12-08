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
    <div className="pc-stack">
      <PageHeader
        title="Mis hijos"
        subtitle="Menores con vínculo autorizado"
        action={
          <button type="button" className="pc-btn pc-btn-primary" onClick={() => navigate(ROUTES.TUTOR_MINOR_NEW)}>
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
        <div className="pc-panel">
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Fecha de nacimiento</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {minores.map((minor) => (
                  <tr key={minor.id}>
                    <td>{minor.nombre || 'Sin nombre'}</td>
                    <td>
                      {minor.fechaNacimiento
                        ? new Date(minor.fechaNacimiento).toLocaleDateString('es-MX')
                        : '-'}
                    </td>
                    <td><StatusBadge status={minor.estado || 'activo'} /></td>
                    <td>
                      <div className="pc-actions-row">
                        <button type="button" className="pc-btn pc-btn-secondary pc-btn-compact" onClick={() => navigate(`/tutor/menores/${minor.id}`)}>
                          Expediente
                        </button>
                        <button type="button" className="pc-btn pc-btn-outline pc-btn-compact" onClick={() => navigate(ROUTES.TUTOR_CITA_NEW)}>
                          Nueva cita
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
