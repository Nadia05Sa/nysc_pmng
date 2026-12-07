import { useState, useEffect } from 'react';
import { adminService } from '../../services';
import { LoadingState, EmptyState, Alert } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';

export default function Auditoria() {
  const [eventos, setEventos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    adminService.auditoria().then((data) => {
      setEventos(Array.isArray(data) ? data : data.data || []);
      setLoading(false);
    }).catch((err) => {
      setError(err.message || 'No se pudieron cargar los eventos de auditoría');
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState />;
  if (error) return <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />;
  if (eventos.length === 0) {
    return (
      <div className="container py-4">
        <PageHeader title="Auditoría" subtitle="Eventos operativos autorizados" />
        <EmptyState title="Sin eventos" message="No hay eventos de auditoría registrados." />
      </div>
    );
  }

  return (
    <div className="container py-4">
      <PageHeader title="Auditoría" subtitle="Eventos operativos" breadcrumb={[{ label: 'Panel', link: '/admin' }, { label: 'Auditoría' }]} />
      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead>
            <tr><th>Fecha</th><th>Usuario</th><th>Acción</th><th>Recurso</th><th>Detalle</th></tr>
          </thead>
          <tbody>
            {eventos.map((e) => (
              <tr key={e.id}>
                <td>{e.fecha || '-'}</td>
                <td>{e.usuario || '-'}</td>
                <td>{e.accion || '-'}</td>
                <td>{e.recurso || '-'}</td>
                <td>{e.detalle || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
