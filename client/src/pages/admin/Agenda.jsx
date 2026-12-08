import { useState, useEffect } from 'react';
import { adminService } from '../../services';
import { LoadingState, EmptyState, Alert } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';

export default function Agenda() {
  const [bloqueos, setBloqueos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    setError('');
    adminService.agenda()
      .then((data) => setBloqueos(Array.isArray(data) ? data : data?.data || []))
      .catch((err) => setError(err.message || 'No se pudo cargar la agenda'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) return <LoadingState message="Cargando agenda…" />;

  return (
    <div className="pc-stack">
      <PageHeader title="Agenda" subtitle="Horarios, bloqueos y configuración operativa" />

      {error && (
        <>
          <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />
          <button type="button" className="pc-btn pc-btn-secondary" onClick={load}>Reintentar</button>
        </>
      )}

      {!error && bloqueos.length === 0 ? (
        <EmptyState
          title="Sin bloqueos configurados"
          message="No hay bloqueos de horario registrados."
        />
      ) : !error ? (
        <div className="pc-panel">
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Hora inicio</th>
                  <th>Hora fin</th>
                  <th>Motivo</th>
                  <th>Tipo</th>
                </tr>
              </thead>
              <tbody>
                {bloqueos.map((b) => (
                  <tr key={b.id}>
                    <td>{b.fecha || '—'}</td>
                    <td>{b.hora_inicio || '—'}</td>
                    <td>{b.hora_fin || '—'}</td>
                    <td>{b.motivo || '—'}</td>
                    <td>{b.tipo || 'Bloqueo'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
    </div>
  );
}
