import { useState, useEffect } from 'react';
import { adminService } from '../../services';
import { LoadingState, EmptyState, Alert, StatusBadge } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';

export default function Pediatras() {
  const [pediatras, setPediatras] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    adminService.pediatras().then((data) => {
      setPediatras(Array.isArray(data) ? data : []);
      setLoading(false);
    }).catch((err) => {
      setError(err.message || 'No se pudieron cargar los pediatras');
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState />;
  if (error) {
    return (
      <div className="container py-4">
        <PageHeader title="Pediatras" subtitle="Datos y disponibilidad" />
        <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />
      </div>
    );
  }
  if (pediatras.length === 0) {
    return (
      <div className="container py-4">
        <PageHeader title="Pediatras" subtitle="Datos y disponibilidad" />
        <EmptyState title="No hay pediatras" message="No se encontraron pediatras registrados." />
      </div>
    );
  }

  return (
    <div className="container py-4">
      <PageHeader title="Pediatras" subtitle="Datos y disponibilidad" breadcrumb={[{ label: 'Panel', link: '/admin' }, { label: 'Pediatras' }]} />
      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead>
            <tr><th>Nombre</th><th>Correo</th><th>Rol</th><th>Estado</th></tr>
          </thead>
          <tbody>
            {pediatras.map((p) => (
              <tr key={p.id}>
                <td>{p.nombre}</td>
                <td>{p.correo}</td>
                <td>{p.rol}</td>
                <td><StatusBadge status={p.estado || 'ACTIVA'} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
