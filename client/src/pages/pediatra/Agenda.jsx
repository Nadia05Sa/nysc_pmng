import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { appointmentService } from '../../services';
import { Alert, EmptyState, LoadingState, StatusBadge } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';
import { ROUTES } from '../../types';

export default function Agenda() {
  const navigate = useNavigate();
  const [citas, setCitas] = useState([]);
  const [filter, setFilter] = useState('todas');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    setError('');
    appointmentService.list()
      .then((data) => setCitas(Array.isArray(data) ? data : data?.data || []))
      .catch((err) => setError(err.message || 'No se pudieron cargar las citas'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    if (filter === 'todas') return citas;
    return citas.filter((c) => String(c.estado || '').toLowerCase() === filter);
  }, [citas, filter]);

  if (loading) return <LoadingState message="Cargando citas…" />;

  return (
    <div>
      <PageHeader
        title="Citas"
        subtitle="Agenda del consultorio autorizado"
        action={
          <button
            type="button"
            className="pc-btn pc-btn-primary"
            style={{ minHeight: 44, padding: '8px 12px' }}
            onClick={() => navigate(ROUTES.PEDIATRA_CONSULTA_NEW)}
          >
            Nueva consulta
          </button>
        }
      />

      <div className="pc-field">
        <label htmlFor="cita-filter" className="pc-label">Filtrar por estado</label>
        <select
          id="cita-filter"
          className="pc-select"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="todas">Todas</option>
          <option value="pendiente">Pendientes</option>
          <option value="solicitada">Solicitudes</option>
          <option value="confirmada">Confirmadas</option>
          <option value="cancelada">Canceladas</option>
        </select>
        <p className="pc-help">Una solicitud enviada no equivale a una cita confirmada.</p>
      </div>

      {error && (
        <>
          <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />
          <button type="button" className="pc-btn pc-btn-secondary pc-btn-block" style={{ marginBottom: 14 }} onClick={load}>
            Reintentar
          </button>
        </>
      )}

      {filtered.length === 0 ? (
        <EmptyState
          title={filter === 'todas' ? 'Agenda vacía' : 'Sin resultados'}
          message={filter === 'todas' ? 'No hay citas registradas.' : 'Ninguna cita coincide con el filtro.'}
        />
      ) : (
        <div className="pc-list pc-list-dense">
          {filtered.map((cita) => (
            <Link key={cita.id} to={`/pediatra/citas/${cita.id}`} className="pc-list-item">
              <div>
                <strong>{cita.menorNombre || 'Paciente'}</strong>
                <div className="pc-help">
                  {cita.inicio ? new Date(cita.inicio).toLocaleString('es-MX') : 'Sin fecha'}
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
