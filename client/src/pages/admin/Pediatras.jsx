import { useState, useEffect } from 'react';
import { adminService } from '../../services';
import { LoadingState, EmptyState, Alert, StatusBadge } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';

export default function Pediatras() {
  const [pediatras, setPediatras] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    setError('');
    adminService.pediatras()
      .then((data) => setPediatras(Array.isArray(data) ? data : []))
      .catch((err) => setError(err.message || 'No se pudieron cargar los pediatras'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) return <LoadingState message="Cargando pediatras…" />;

  return (
    <div className="pc-stack">
      <PageHeader title="Pediatras" subtitle="Datos y disponibilidad operativa" />

      {error && (
        <>
          <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />
          <button type="button" className="pc-btn pc-btn-secondary" onClick={load}>Reintentar</button>
        </>
      )}

      {!error && pediatras.length === 0 ? (
        <EmptyState title="No hay pediatras" message="No se encontraron pediatras registrados." />
      ) : !error ? (
        <div className="pc-panel">
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Correo</th>
                  <th>Rol</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {pediatras.map((p) => (
                  <tr key={p.id}>
                    <td>{p.nombre || '—'}</td>
                    <td>{p.correo || '—'}</td>
                    <td>{p.rol || p.role || '—'}</td>
                    <td><StatusBadge status={p.estado || 'ACTIVA'} /></td>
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
