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
    <div className="pc-stack">
      <PageHeader
        title="Citas"
        subtitle="Agenda del consultorio autorizado"
        action={
          <button type="button" className="pc-btn pc-btn-primary" onClick={() => navigate(ROUTES.PEDIATRA_CITA_NEW)}>
            + Crear cita
          </button>
        }
      />

      <div className="pc-field pc-filter-field">
        <label htmlFor="cita-filter" className="pc-label">Filtrar por estado</label>
        <select id="cita-filter" className="pc-select" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="todas">Todas</option>
          <option value="pendiente">Pendientes</option>
          <option value="solicitada">Solicitudes</option>
          <option value="programada">Programadas</option>
          <option value="confirmada">Confirmadas</option>
          <option value="cancelada">Canceladas</option>
        </select>
        <p className="pc-help">Una solicitud enviada no equivale a una cita confirmada.</p>
      </div>

      {error && (
        <>
          <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />
          <button type="button" className="pc-btn pc-btn-secondary" onClick={load}>Reintentar</button>
        </>
      )}

      {filtered.length === 0 ? (
        <EmptyState
          title={filter === 'todas' ? 'Agenda vacía' : 'Sin resultados'}
          message={filter === 'todas' ? 'No hay citas registradas.' : 'Ninguna cita coincide con el filtro.'}
        />
      ) : (
        <div className="pc-panel">
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead>
                <tr>
                  <th>Paciente</th>
                  <th>Fecha</th>
                  <th>Hora</th>
                  <th>Estado</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((cita) => (
                  <tr key={cita.id}>
                    <td>{cita.menorNombre || 'Paciente'}</td>
                    <td>{cita.inicio ? new Date(cita.inicio).toLocaleDateString('es-MX') : '-'}</td>
                    <td>
                      {cita.inicio
                        ? new Date(cita.inicio).toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })
                        : '-'}
                    </td>
                    <td><StatusBadge status={cita.estado || 'pendiente'} /></td>
                    <td><Link to={`/pediatra/citas/${cita.id}`}>Ver detalle →</Link></td>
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
