import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../../services';
import { Alert, EmptyState, LoadingState } from '../../components/common';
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

  if (loading) return <LoadingState message="Cargando consultorios…" />;

  const filtered = items.filter((item) => {
    const haystack = `${item.nombre || ''} ${item.correo || ''} ${item.consultorio || ''}`.toLowerCase();
    return haystack.includes(query.trim().toLowerCase());
  });

  return (
    <div>
      <PageHeader
        title="Consultorios"
        subtitle="Contacto, dirección y estado operativo"
      />

      <div className="pc-field">
        <label htmlFor="clinic-search" className="pc-label">Buscar</label>
        <input
          id="clinic-search"
          className="pc-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Nombre, correo o consultorio"
        />
      </div>

      {error && <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />}

      {filtered.length === 0 ? (
        <EmptyState
          title={query ? 'Sin resultados' : 'Sin consultorios'}
          message={query ? 'Ningún consultorio coincide con la búsqueda.' : 'Crea un consultorio para comenzar.'}
        />
      ) : (
        <div className="pc-list">
          {filtered.map((item) => (
            <div key={item.id || item.correo} className="pc-card">
              <strong>{item.nombre || item.consultorio || 'Consultorio'}</strong>
              <div className="pc-help" style={{ marginTop: 6 }}>
                {item.correo || 'Sin correo'} · {item.telefono || 'Sin teléfono'}
              </div>
              <div className="pc-help">
                {item.direccion || 'Sin dirección registrada'} · Estado: {item.estado || 'activo'}
              </div>
              <div style={{ marginTop: 12 }}>
                <Link to="/admin/pediatras" className="pc-btn pc-btn-secondary" style={{ minHeight: 44 }}>
                  Ver detalle / editar
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
