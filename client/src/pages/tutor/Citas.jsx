import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { appointmentService } from '../../services';
import { Alert, EmptyState, LoadingState, StatusBadge } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';
import { ROUTES } from '../../types';

export default function Citas() {
  const navigate = useNavigate();
  const [citas, setCitas] = useState([]);
  const [filter, setFilter] = useState('todas');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    appointmentService.list()
      .then((data) => setCitas(Array.isArray(data) ? data : data.data || []))
      .catch((err) => setError(err.message || 'No se pudieron cargar las citas'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    if (filter === 'todas') return citas;
    return citas.filter((c) => String(c.estado || '').toLowerCase() === filter);
  }, [citas, filter]);

  if (loading) return <LoadingState message="Cargando citas…" />;

  return (
    <div>
      <PageHeader
        title="Mis citas"
        subtitle="Listado, filtros y detalle"
        action={
          <button
            type="button"
            className="pc-btn pc-btn-primary"
            style={{ minHeight: 44, padding: '8px 12px' }}
            onClick={() => navigate(ROUTES.TUTOR_CITA_NEW)}
          >
            Solicitar
          </button>
        }
      />

      <div className="pc-alert pc-alert-info" role="status">
        <span aria-hidden="true">ℹ</span>
        <div>
          <strong style={{ display: 'block', marginBottom: 2 }}>Solicitud ≠ confirmación</strong>
          <div style={{ fontSize: 14 }}>
            Enviar una solicitud de reprogramación o cancelación no significa que el cambio esté aprobado.
          </div>
        </div>
      </div>

      <div className="pc-field">
        <label htmlFor="tutor-cita-filter" className="pc-label">Filtrar</label>
        <select
          id="tutor-cita-filter"
          className="pc-select"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="todas">Todas</option>
          <option value="solicitada">Solicitudes enviadas</option>
          <option value="pendiente">Pendientes</option>
          <option value="confirmada">Confirmadas</option>
          <option value="cancelada">Canceladas</option>
        </select>
      </div>

      {error && <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />}

      {filtered.length === 0 ? (
        <EmptyState
          title={filter === 'todas' ? 'No hay citas' : 'Sin resultados'}
          message={filter === 'todas' ? 'Aún no tienes citas registradas.' : 'Ninguna cita coincide con el filtro.'}
          action={() => navigate(ROUTES.TUTOR_CITA_NEW)}
          actionLabel="Solicitar cita"
        />
      ) : (
        <div className="pc-list pc-list-dense">
          {filtered.map((cita) => (
            <Link key={cita.id} to={`/tutor/citas/${cita.id}`} className="pc-list-item">
              <div>
                <strong>{cita.menorNombre || 'Cita'}</strong>
                <div className="pc-help">
                  {cita.inicio ? new Date(cita.inicio).toLocaleString('es-MX') : 'Sin fecha'}
                  {cita.pediatraNombre ? ` · ${cita.pediatraNombre}` : ''}
                </div>
              </div>
              <StatusBadge status={cita.estado || 'pendiente'} />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
