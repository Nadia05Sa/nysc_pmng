import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { minorService } from '../../services';
import { LoadingState, Alert } from '../../components/common';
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
  if (!minor && !error) return null;

  return (
    <div className="pc-stack">
      <PageHeader
        title="Detalle del menor"
        subtitle={minor?.nombre || ''}
      />

      {error && <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />}

      {minor && (
        <>
          <section className="pc-panel">
            <h2 className="pc-section-title">{minor.nombre}</h2>
            <p className="pc-help">ID: {minor.id}</p>
            <div className="pc-form-grid">
              <div className="pc-field">
                <span className="pc-label">Fecha de nacimiento</span>
                <p className="pc-value">{minor.fechaNacimiento || '—'}</p>
              </div>
              <div className="pc-field">
                <span className="pc-label">Género</span>
                <p className="pc-value">{minor.genero || '—'}</p>
              </div>
              <div className="pc-field">
                <span className="pc-label">Estado</span>
                <p className="pc-value">{minor.estado || 'Activo'}</p>
              </div>
            </div>
          </section>

          <div className="pc-actions-row">
            <button type="button" className="pc-btn pc-btn-primary" onClick={() => navigate('/tutor/citas/nueva')}>
              Solicitar cita
            </button>
            <button type="button" className="pc-btn pc-btn-secondary" onClick={() => navigate('/tutor/citas')}>
              Ver citas
            </button>
            <button type="button" className="pc-btn pc-btn-outline" onClick={() => navigate('/tutor/menores')}>
              Volver al listado
            </button>
          </div>
        </>
      )}
    </div>
  );
}
