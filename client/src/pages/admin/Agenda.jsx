import { useState, useEffect } from 'react';
import { adminService } from '../../services';
import { LoadingState, EmptyState, Alert } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';

export default function Agenda() {
  const [bloqueos, setBloqueos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    adminService.agenda().then((data) => {
      setBloqueos(Array.isArray(data) ? data : data.data || []);
      setLoading(false);
    }).catch((err) => {
      setError(err.message || 'No se pudo cargar la agenda');
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState />;
  if (error) return <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />;
  if (bloqueos.length === 0) {
    return (
      <div className="container py-4">
        <PageHeader title="Agenda" subtitle="Horarios, bloqueos y configuración" />
        <EmptyState title="Sin bloqueos configurados" message="No hay bloqueos de horario registrados." />
      </div>
    );
  }

  return (
    <div className="container py-4">
      <PageHeader title="Agenda" subtitle="Horarios y bloqueos" breadcrumb={[{ label: 'Panel', link: '/admin' }, { label: 'Agenda' }]} />
      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead>
            <tr><th>Fecha</th><th>Hora inicio</th><th>Hora fin</th><th>Motivo</th><th>Tipo</th></tr>
          </thead>
          <tbody>
            {bloqueos.map((b) => (
              <tr key={b.id}>
                <td>{b.fecha || '-'}</td>
                <td>{b.hora_inicio || '-'}</td>
                <td>{b.hora_fin || '-'}</td>
                <td>{b.motivo || '-'}</td>
                <td>{b.tipo || 'Bloqueo'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
