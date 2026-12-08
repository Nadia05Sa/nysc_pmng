import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { minorService } from '../../services';
import { Alert, LoadingState, StatusBadge } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';
import { CLINIC_NAME } from '../../components/layout/navConfig';

export default function DetallePaciente() {
  const { minorId } = useParams();
  const navigate = useNavigate();
  const [minor, setMinor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    minorService.get(minorId)
      .then((data) => setMinor(data))
      .catch((err) => setError(err.message || 'No se pudo cargar el paciente'))
      .finally(() => setLoading(false));
  }, [minorId]);

  if (loading) return <LoadingState message="Cargando expediente…" />;
  if (error) return <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />;
  if (!minor) return null;

  return (
    <div className="pc-stack">
      <PageHeader title="Expediente del paciente" subtitle={minor.nombre || ''} />

      <div className="pc-page-grid">
        <section className="pc-panel">
          <h3 className="pc-section-title">{minor.nombre}</h3>
          <div className="pc-form-grid">
            <div className="pc-field">
              <span className="pc-label">Fecha de nacimiento</span>
              <p className="pc-value">{minor.fechaNacimiento || '—'}</p>
            </div>
            <div className="pc-field">
              <span className="pc-label">Sexo registrado</span>
              <p className="pc-value">{minor.genero || minor.sexo || '—'}</p>
            </div>
            <div className="pc-field">
              <span className="pc-label">Tutor autorizado</span>
              <p className="pc-value">{minor.tutorNombre || minor.tutorId || '—'}</p>
            </div>
            <div className="pc-field">
              <span className="pc-label">Consultorio</span>
              <p className="pc-value">{minor.consultorio || CLINIC_NAME}</p>
            </div>
            <div className="pc-field">
              <span className="pc-label">Estado</span>
              <StatusBadge status={minor.estado || 'activo'} />
            </div>
          </div>
        </section>

        <section className="pc-panel">
          <h3 className="pc-section-title">Accesos del expediente</h3>
          <div className="pc-stack-tight">
            <button type="button" className="pc-btn pc-btn-primary pc-btn-block" onClick={() => navigate(`/pediatra/pacientes/${minor.id}/crecimiento`)}>
              Crecimiento
            </button>
            <button type="button" className="pc-btn pc-btn-secondary pc-btn-block" onClick={() => navigate(`/pediatra/pacientes/${minor.id}/vacunacion`)}>
              Vacunas
            </button>
            <button type="button" className="pc-btn pc-btn-secondary pc-btn-block" onClick={() => navigate('/pediatra/consultas/nueva')}>
              Registrar consulta
            </button>
            <button type="button" className="pc-btn pc-btn-outline pc-btn-block" onClick={() => navigate('/pediatra/pacientes')}>
              Volver al listado
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
