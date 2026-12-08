import { useState, useEffect } from 'react';
import { adminService } from '../../services';
import { LoadingState, EmptyState, Alert } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';

export default function Auditoria() {
  const [eventos, setEventos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    setError('');
    adminService.auditoria()
      .then((data) => setEventos(Array.isArray(data) ? data : data?.data || []))
      .catch((err) => setError(err.message || 'No se pudieron cargar los eventos de auditoría'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) return <LoadingState message="Cargando auditoría…" />;

  return (
    <div className="pc-stack">
      <PageHeader title="Auditoría" subtitle="Eventos operativos autorizados" />

      <div className="pc-demo-banner" role="note">
        El administrador consulta eventos operativos; no obtiene acceso automático a expedientes clínicos.
      </div>

      {error && (
        <>
          <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />
          <button type="button" className="pc-btn pc-btn-secondary" onClick={load}>Reintentar</button>
        </>
      )}

      {!error && eventos.length === 0 ? (
        <EmptyState title="Sin eventos" message="No hay eventos de auditoría registrados." />
      ) : !error ? (
        <div className="pc-panel">
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Usuario</th>
                  <th>Acción</th>
                  <th>Recurso</th>
                  <th>Detalle</th>
                </tr>
              </thead>
              <tbody>
                {eventos.map((e) => (
                  <tr key={e.id}>
                    <td>{e.fecha || '—'}</td>
                    <td>{e.usuario || '—'}</td>
                    <td>{e.accion || '—'}</td>
                    <td>{e.recurso || '—'}</td>
                    <td>{e.detalle || '—'}</td>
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
