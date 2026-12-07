import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { minorService } from '../../services';
import { Button, LoadingState, Alert } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';

export default function DetalleMenor() {
  const { minorId } = useParams();
  const navigate = useNavigate();
  const [minor, setMinor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    minorService.get(minorId).then((data) => {
      setMinor(data);
      setLoading(false);
    }).catch((err) => {
      setError(err.message || 'No se pudo cargar el detalle del menor');
      setLoading(false);
    });
  }, [minorId]);

  if (loading) return <LoadingState />;
  if (error) return <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />;
  if (!minor) return null;

  return (
    <div className="container py-4">
      <PageHeader
        title="Detalle del menor"
        subtitle={minor.nombre || ''}
        breadcrumb={[{ label: 'Mis menores', link: '/tutor/menores' }, { label: 'Detalle' }]}
      />
      <div className="row">
        <div className="col-md-8">
          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="card-title">{minor.nombre}</h2>
              <p className="text-muted">ID: {minor.id}</p>
              <hr />
              <p><strong>Fecha de nacimiento:</strong> {minor.fechaNacimiento}</p>
              <p><strong>Género:</strong> {minor.genero}</p>
              <p><strong>Estado:</strong> {minor.estado || 'Activo'}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="d-grid gap-2">
            <Button variant="outline" onClick={() => navigate('/tutor/menores')}>Volver al listado</Button>
            <Button variant="primary" onClick={() => navigate('/tutor/citas/nueva')}>Solicitar cita</Button>
            <Button variant="outline" onClick={() => navigate('/tutor/citas')}>Ver citas</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
