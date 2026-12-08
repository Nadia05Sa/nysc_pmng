import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { appointmentService, minorService } from '../../services';
import { Alert, EmptyState, LoadingState, StatusBadge } from '../../components/common';
import { useAuth } from '../../hooks/useAuth';
import { CLINIC_NAME } from '../../components/layout/navConfig';
import { ROUTES } from '../../types';

function isSameDay(value) {
  if (!value) return false;
  const date = new Date(value);
  const now = new Date();
  return date.toDateString() === now.toDateString();
}

function isSameMonth(value) {
  if (!value) return false;
  const date = new Date(value);
  const now = new Date();
  return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth();
}

function Metric({ title, value, note }) {
  return (
    <div className="pc-stat">
      <div>
        <span>{title}</span>
        <div className="pc-help">{note}</div>
      </div>
      <strong>{value}</strong>
    </div>
  );
}

export default function Inicio() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [citas, setCitas] = useState([]);
  const [pacientes, setPacientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    setError('');
    Promise.all([
      appointmentService.list().catch(() => []),
      minorService.listForPediatra().catch(() => []),
    ])
      .then(([appointments, minors]) => {
        setCitas(Array.isArray(appointments) ? appointments : appointments?.data || []);
        setPacientes(Array.isArray(minors) ? minors : []);
      })
      .catch((err) => setError(err.message || 'No se pudo cargar el resumen.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const stats = useMemo(() => {
    const today = citas.filter((c) => isSameDay(c.inicio));
    const month = citas.filter((c) => isSameMonth(c.inicio));
    const pending = citas.filter((c) => {
      const estado = String(c.estado || '').toLowerCase();
      return estado === 'pendiente' || estado === 'solicitada' || estado === 'programada';
    });
    const confirmedToday = today.filter((c) => String(c.estado || '').toLowerCase() === 'confirmada').length;
    return {
      pacientes: pacientes.length,
      hoy: today.length,
      mes: month.length,
      pendientes: pending.length,
      todayNote: `${confirmedToday} confirmadas · ${Math.max(today.length - confirmedToday, 0)} programadas`,
      todayList: [...today].sort((a, b) => new Date(a.inicio) - new Date(b.inicio)).slice(0, 6),
      recentPatients: pacientes.slice(0, 5),
    };
  }, [citas, pacientes]);

  if (loading) return <LoadingState message="Cargando panel del consultorio…" />;

  const firstName = (user?.nombre || 'Pediatra').split(' ')[0];
  const todayLabel = new Date().toLocaleDateString('es-MX', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="pc-stack">
      <div className="pc-context-row">
        <span className="pc-help">{CLINIC_NAME} / Pediatra</span>
        <span className="pc-help">{todayLabel}</span>
        <span className="pc-badge">Demostración</span>
      </div>

      <div className="pc-hero">
        <h2 className="pc-title-display">Tu día, en perspectiva</h2>
        <p className="pc-subtitle">
          {user?.nombre || 'Pediatra'} · {CLINIC_NAME}
        </p>
      </div>

      <div className="pc-panel">
        <h3 className="pc-section-title">Buen día, {firstName}</h3>
        <p className="pc-lede">
          Todo lo importante para acompañar a tus pacientes, en un solo lugar.
        </p>
        <span className="pc-badge pc-badge-success">Consultorio activo</span>
      </div>

      {error && (
        <>
          <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />
          <button type="button" className="pc-btn pc-btn-secondary" onClick={load}>Reintentar</button>
        </>
      )}

      <div className="pc-stat-grid">
        <Metric title="Pacientes activos" value={stats.pacientes} note={`Solo ${CLINIC_NAME}`} />
        <Metric title="Citas de hoy" value={stats.hoy} note={stats.todayNote} />
        <Metric title="Consultas este mes" value={stats.mes} note="Registros del mes actual" />
        <Metric title="Citas pendientes" value={stats.pendientes} note="Por confirmar" />
      </div>

      <div className="pc-quick-grid">
        <button type="button" className="pc-btn pc-btn-primary" onClick={() => navigate(ROUTES.PEDIATRA_PACIENTE_NEW)}>
          + Registrar paciente
        </button>
        <button type="button" className="pc-btn pc-btn-secondary" onClick={() => navigate(ROUTES.PEDIATRA_CONSULTA_NEW)}>
          + Registrar consulta
        </button>
        <button type="button" className="pc-btn pc-btn-secondary" onClick={() => navigate(ROUTES.PEDIATRA_CITA_NEW)}>
          + Crear cita
        </button>
      </div>

      <div className="pc-page-grid">
        <section className="pc-panel">
          <h3 className="pc-section-title">Próximas citas de hoy</h3>
          {stats.todayList.length === 0 ? (
            <EmptyState
              title="No hay citas hoy"
              message="Cuando haya citas programadas para hoy aparecerán aquí."
              action={() => navigate(ROUTES.PEDIATRA_AGENDA)}
              actionLabel="Ir a citas"
            />
          ) : (
            <div className="pc-table-wrap">
              <table className="pc-table">
                <thead>
                  <tr>
                    <th>Paciente</th>
                    <th>Fecha</th>
                    <th>Hora</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.todayList.map((cita) => (
                    <tr key={cita.id}>
                      <td>
                        <Link to={`/pediatra/citas/${cita.id}`}>{cita.menorNombre || 'Paciente'}</Link>
                      </td>
                      <td>{cita.inicio ? new Date(cita.inicio).toLocaleDateString('es-MX') : '-'}</td>
                      <td>
                        {cita.inicio
                          ? new Date(cita.inicio).toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })
                          : '-'}
                      </td>
                      <td><StatusBadge status={cita.estado || 'programada'} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="pc-panel">
          <h3 className="pc-section-title">Pacientes recientes</h3>
          {stats.recentPatients.length === 0 ? (
            <EmptyState title="Sin pacientes" message="Aún no hay pacientes autorizados." />
          ) : (
            <div className="pc-table-wrap">
              <table className="pc-table">
                <thead>
                  <tr>
                    <th>Registro</th>
                    <th>Detalle</th>
                    <th>Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentPatients.map((p) => (
                    <tr key={p.id}>
                      <td>{p.nombre}</td>
                      <td className="pc-meta">{p.fechaNacimiento || 'Sin fecha'} · {CLINIC_NAME}</td>
                      <td>
                        <Link to={`/pediatra/pacientes/${p.id}`}>Ver expediente →</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
