import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { appointmentService } from '../../services';
import { Button, LoadingState, Alert } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';

export default function DetalleCita() {
  const { appointmentId } = useParams();
  const navigate = useNavigate();
  const [cita, setCita] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    appointmentService.get(appointmentId).then((data) => {
      setCita(data);
      setLoading(false);
    }).catch((err) => {
      setError(err.message || 'No se pudo cargar la cita');
      setLoading(false);
    });
  }, [appointmentId]);

  if (loading) return <LoadingState />;
  if (error) return <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />;
  if (!cita) return null;

  const inicio = cita.inicio ? new Date(cita.inicio).toLocaleString() : '-';
  const fin = cita.fin ? new Date(cita.fin).toLocaleString() : '-';

  return (
    <div className="container py-4">
      <PageHeader
        title="Detalle de cita"
        subtitle={inicio}
        breadcrumb={[{ label: 'Agenda', link: '/pediatra/agenda' }, { label: 'Detalle' }]}
      />
      <div className="row">
        <div className="col-md-8">
          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="card-title">Cita #{cita.id}</h2>
              <p><strong>Paciente:</strong> {cita.menorNombre || '-'}</p>
              <p><strong>Fecha y hora:</strong> {inicio} - {fin}</p>
              <p><strong>Estado:</strong> {cita.estado}</p>
              {cita.motivo && <p><strong>Motivo:</strong> {cita.motivo}</p>}
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="d-grid gap-2">
            <Button variant="outline" onClick={() => navigate('/pediatra/agenda')}>Volver a agenda</Button>
            {cita.menorId && (
              <>
                <Button variant="primary" onClick={() => navigate(`/pediatra/pacientes/${cita.menorId}`)}>
                  Ver expediente
                </Button>
                <Button variant="outline" onClick={() => navigate('/pediatra/consultas/nueva')}>
                  Registrar consulta
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
