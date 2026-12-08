import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { appointmentService, minorService } from '../../services';
import { Alert, EmptyState, LoadingState } from '../../components/common';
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
  const linked = menores[0];

  return (
    <div className="pc-stack">
      <div className="pc-context-row">
        <span className="pc-badge">Demostración · Datos ficticios</span>
      </div>

      <div className="pc-hero">
        <h2 className="pc-title-display">Hola, {firstName}</h2>
        <p className="pc-subtitle">
          Acceso limitado a menores con vínculo autorizado.
        </p>
      </div>

      <div className="pc-demo-banner" role="note">
        Solo puedes consultar la información autorizada de tus menores vinculados.
      </div>

      {error && (
        <>
          <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} title="Error de conexión" />
          <button type="button" className="pc-btn pc-btn-secondary" onClick={load}>Reintentar</button>
        </>
      )}

      <div className="pc-stat-grid">
        <div className="pc-stat">
          <div>
            <span>Menores vinculados</span>
            <div className="pc-help">Vínculo autorizado</div>
          </div>
          <strong>{menores.length}</strong>
        </div>
        <div className="pc-stat">
          <div>
            <span>Citas registradas</span>
            <div className="pc-help">Solicitudes y confirmadas</div>
          </div>
          <strong>{citas.length}</strong>
        </div>
      </div>

      <div className="pc-page-grid">
        <section className="pc-panel">
          <h3 className="pc-section-title">Menor vinculado</h3>
          {linked ? (
            <Link to={`/tutor/menores/${linked.id}`} className="pc-list-item">
              <div>
                <strong>{linked.nombre}</strong>
                <div className="pc-help">
                  {linked.fechaNacimiento ? `Nacimiento: ${linked.fechaNacimiento}` : 'Sin fecha de nacimiento'}
                </div>
              </div>
              <span aria-hidden="true">→</span>
            </Link>
          ) : (
            <EmptyState
              title="Aún no hay menores"
              message="Registra un menor con vínculo autorizado."
              action={() => navigate(ROUTES.TUTOR_MINOR_NEW)}
              actionLabel="Registrar menor"
            />
          )}
        </section>

        <section className="pc-panel">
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
              message="Una solicitud enviada no cambia la cita hasta confirmación del consultorio."
              action={() => navigate(ROUTES.TUTOR_CITA_NEW)}
              actionLabel="Solicitar cita"
            />
          )}
        </section>
      </div>

      <div className="pc-quick-grid">
        <button type="button" className="pc-btn pc-btn-primary" onClick={() => navigate(ROUTES.TUTOR_SEGUIMIENTO)}>
          Ver seguimiento
        </button>
        <button type="button" className="pc-btn pc-btn-secondary" onClick={() => navigate(ROUTES.TUTOR_CITAS)}>
          Mis citas
        </button>
      </div>
    </div>
  );
}
