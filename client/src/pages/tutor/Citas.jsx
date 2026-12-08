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
    <div className="pc-stack">
      <PageHeader
        title="Mis citas"
        subtitle="Listado, filtros y detalle"
        action={
          <button type="button" className="pc-btn pc-btn-primary" onClick={() => navigate(ROUTES.TUTOR_CITA_NEW)}>
            Solicitar
          </button>
        }
      />

      <div className="pc-alert pc-alert-info" role="status">
        <span className="pc-alert__icon" aria-hidden="true">ℹ</span>
        <div className="pc-alert__body">
          <strong className="pc-alert__title">Solicitud ≠ confirmación</strong>
          <div className="pc-alert__message">
            Enviar una solicitud de reprogramación o cancelación no significa que el cambio esté aprobado.
          </div>
        </div>
      </div>

      <div className="pc-field pc-filter-field">
        <label htmlFor="tutor-cita-filter" className="pc-label">Filtrar</label>
        <select id="tutor-cita-filter" className="pc-select" value={filter} onChange={(e) => setFilter(e.target.value)}>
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
        <div className="pc-panel">
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead>
                <tr>
                  <th>Fecha/Hora</th>
                  <th>Menor</th>
                  <th>Pediatra</th>
                  <th>Estado</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((cita) => (
                  <tr key={cita.id}>
                    <td>{cita.inicio ? new Date(cita.inicio).toLocaleString('es-MX') : '-'}</td>
                    <td>{cita.menorNombre || '-'}</td>
                    <td>{cita.pediatraNombre || '-'}</td>
                    <td><StatusBadge status={cita.estado || 'pendiente'} /></td>
                    <td><Link to={`/tutor/citas/${cita.id}`}>Ver detalle →</Link></td>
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
