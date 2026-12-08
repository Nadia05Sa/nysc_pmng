import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { minorService } from '../../services';
import { Alert, EmptyState, LoadingState } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';
import { ROUTES } from '../../types';

export default function Seguimiento() {
  const navigate = useNavigate();
  const [menores, setMenores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    minorService.list()
      .then((data) => setMenores(Array.isArray(data) ? data : data?.data || []))
      .catch((err) => setError(err.message || 'No se pudo cargar el seguimiento'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingState message="Cargando seguimiento…" />;

  return (
    <div className="pc-stack">
      <PageHeader
        title="Seguimiento"
        subtitle="Consulta autorizada de crecimiento y vacunas. Sin edición de registros clínicos."
      />

      <div className="pc-demo-banner" role="note">
        Solo menores con vínculo autorizado. PediControl no sustituye la valoración profesional.
      </div>

      {error && <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />}

      {menores.length === 0 ? (
        <EmptyState
          title="Sin menores vinculados"
          message="Cuando tengas un vínculo autorizado podrás consultar el seguimiento aquí."
          action={() => navigate(ROUTES.TUTOR_MINORES)}
          actionLabel="Ver mis hijos"
        />
      ) : (
        <div className="pc-cards-grid">
          {menores.map((menor) => (
            <div key={menor.id} className="pc-card">
              <strong style={{ fontSize: 15 }}>{menor.nombre}</strong>
              <p className="pc-meta" style={{ margin: '6px 0 12px' }}>
                {menor.fechaNacimiento || 'Sin fecha de nacimiento'}
              </p>
              <Link to={`/tutor/menores/${menor.id}`} className="pc-btn pc-btn-secondary pc-btn-block">
                Ver expediente autorizado
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
