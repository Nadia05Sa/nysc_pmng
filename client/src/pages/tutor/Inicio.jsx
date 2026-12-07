import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { appointmentService, minorService } from '../../services';
import { Alert, EmptyState, LoadingState } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';
import { useAuth } from '../../hooks/useAuth';
import { ROUTES } from '../../types';

export default function TutorInicio() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [menores, setMenores] = useState([]);
  const [citas, setCitas] = useState([]);

  const load = () => {
    setLoading(true);
    setError('');
    Promise.all([
      minorService.list().catch(() => []),
      appointmentService.list().catch(() => []),
    ])
      .then(([minors, appointments]) => {
        setMenores(Array.isArray(minors) ? minors : []);
        setCitas(Array.isArray(appointments) ? appointments : []);
      })
      .catch((err) => setError(err.message || 'No se pudo cargar el inicio. Revisa tu conexión.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) return <LoadingState message="Cargando tu resumen…" />;

  const firstName = (user?.nombre || 'Tutor').split(' ')[0];
  const nextCita = [...citas]
    .filter((c) => c.inicio && !['cancelada', 'completada'].includes(String(c.estado || '').toLowerCase()))
    .sort((a, b) => new Date(a.inicio) - new Date(b.inicio))[0];

  return (
    <div>
      <PageHeader
        title={`Hola, ${firstName}`}
        subtitle="Resumen de tus menores y citas autorizadas"
      />

      <div className="pc-demo-banner" role="note">
        Los registros mostrados son de demostración. PediControl no sustituye la valoración profesional.
      </div>

      {error && (
        <Alert
          message={error}
          variant="danger"
          dismissible
          onDismiss={() => setError('')}
          title="Error de conexión"
        />
      )}
      {error && (
        <button type="button" className="pc-btn pc-btn-secondary pc-btn-block" style={{ marginBottom: 14 }} onClick={load}>
          Reintentar
        </button>
      )}

      <div className="pc-stat-grid" style={{ marginBottom: 16 }}>
        <div className="pc-stat">
          <span>Menores vinculados</span>
          <strong>{menores.length}</strong>
        </div>
        <div className="pc-stat">
          <span>Citas registradas</span>
          <strong>{citas.length}</strong>
        </div>
      </div>

      <div className="pc-page-grid" style={{ marginBottom: 16 }}>
        <section>
          <h3 className="pc-section-title">Próxima cita</h3>
          {nextCita ? (
            <Link to={`/tutor/citas/${nextCita.id}`} className="pc-list-item">
              <div>
                <strong>{nextCita.menorNombre || 'Cita programada'}</strong>
                <div className="pc-help">
                  {nextCita.inicio ? new Date(nextCita.inicio).toLocaleString('es-MX') : 'Sin fecha'}
                  {nextCita.estado ? ` · ${nextCita.estado}` : ''}
                </div>
              </div>
              <span aria-hidden="true">→</span>
            </Link>
          ) : (
            <EmptyState
              title="Sin citas próximas"
              message="Cuando tengas una cita confirmada aparecerá aquí."
              action={() => navigate(ROUTES.TUTOR_CITA_NEW)}
              actionLabel="Solicitar cita"
            />
          )}
        </section>

        <section>
          <h3 className="pc-section-title">Mis hijos</h3>
          {menores.length === 0 ? (
            <EmptyState
              title="Aún no hay menores"
              message="Registra un menor con vínculo autorizado para ver su expediente."
              action={() => navigate(ROUTES.TUTOR_MINOR_NEW)}
              actionLabel="Registrar menor"
            />
          ) : (
            <div className="pc-list">
              {menores.slice(0, 3).map((menor) => (
                <Link key={menor.id} to={`/tutor/menores/${menor.id}`} className="pc-list-item">
                  <div>
                    <strong>{menor.nombre}</strong>
                    <div className="pc-help">
                      {menor.fechaNacimiento ? `Nacimiento: ${menor.fechaNacimiento}` : 'Sin fecha de nacimiento'}
                    </div>
                  </div>
                  <span aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>

      <div className="pc-quick-grid">
        <button type="button" className="pc-btn pc-btn-primary" onClick={() => navigate(ROUTES.TUTOR_MINORES)}>
          Ver mis hijos
        </button>
        <button type="button" className="pc-btn pc-btn-secondary" onClick={() => navigate(ROUTES.TUTOR_CITAS)}>
          Mis citas
        </button>
      </div>
    </div>
  );
}
