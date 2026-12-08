import { useEffect, useMemo, useState } from 'react';
import { adminService } from '../../services';
import { Alert, EmptyState, LoadingState, StatusBadge } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';

export default function Consultorios() {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    adminService.pediatras()
      .then((data) => setItems(Array.isArray(data) ? data : []))
      .catch((err) => setError(err.message || 'No se pudieron cargar los consultorios'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) =>
      `${item.nombre || ''} ${item.correo || ''} ${item.consultorio || ''} ${item.ciudad || ''}`.toLowerCase().includes(q),
    );
  }, [items, query]);

  if (loading) return <LoadingState message="Cargando consultorios…" />;

  return (
    <div className="pc-stack">
      <PageHeader title="Consultorios" subtitle="Contacto, dirección y estado operativo" />

      <div className="pc-field pc-filter-field">
        <label htmlFor="clinic-search" className="pc-label">Buscar</label>
        <input
          id="clinic-search"
          className="pc-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Nombre, correo, ciudad o consultorio"
        />
      </div>

      {error && <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />}

      {filtered.length === 0 ? (
        <EmptyState
          title={query ? 'Sin resultados' : 'Sin consultorios'}
          message={query ? 'Ningún consultorio coincide con la búsqueda.' : 'Aún no hay consultorios registrados.'}
        />
      ) : (
        <div className="pc-panel">
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Contacto</th>
                  <th>Dirección</th>
                  <th>Ciudad</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr key={item.id || item.correo}>
                    <td>{item.nombre || item.consultorio || 'Consultorio'}</td>
                    <td>
                      <div>{item.correo || 'Sin correo'}</div>
                      <div className="pc-help">{item.telefono || 'Sin teléfono'}</div>
                    </td>
                    <td>{item.direccion || '-'}</td>
                    <td>
                      {[item.ciudad, item.estadoGeo || item.entidad, item.codigoPostal]
                        .filter(Boolean)
                        .join(', ') || '-'}
                    </td>
                    <td><StatusBadge status={item.estado || 'activo'} /></td>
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
