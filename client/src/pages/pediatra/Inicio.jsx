import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { appointmentService, minorService } from '../../services';
import { Alert, EmptyState, LoadingState, StatusBadge } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';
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

export default function Inicio() {
  const navigate = useNavigate();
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
      return estado === 'pendiente' || estado === 'solicitada';
    });
    return {
      pacientes: pacientes.length,
      hoy: today.length,
      mes: month.length,
      pendientes: pending.length,
      todayList: today.slice(0, 4),
    };
  }, [citas, pacientes]);

  if (loading) return <LoadingState message="Cargando panel del consultorio…" />;

  return (
    <div>
      <PageHeader
        title="Inicio"
        subtitle="Resumen del consultorio autorizado"
      />

      <div className="pc-demo-banner" role="note">
        Datos de demostración coherentes entre vistas. Solo se muestran registros clínicos; sin percentiles ni diagnósticos automáticos.
      </div>

      {error && (
        <>
          <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />
          <button type="button" className="pc-btn pc-btn-secondary pc-btn-block" style={{ marginBottom: 14 }} onClick={load}>
            Reintentar
          </button>
        </>
      )}

      <div className="pc-stat-grid" style={{ marginBottom: 16 }}>
        <div className="pc-stat"><span>Pacientes activos</span><strong>{stats.pacientes}</strong></div>
        <div className="pc-stat"><span>Citas del día</span><strong>{stats.hoy}</strong></div>
        <div className="pc-stat"><span>Consultas del mes</span><strong>{stats.mes}</strong></div>
        <div className="pc-stat"><span>Citas pendientes</span><strong>{stats.pendientes}</strong></div>
      </div>

      <div className="pc-page-grid">
        <section>
          <h3 className="pc-section-title">Accesos rápidos</h3>
          <div className="pc-quick-grid">
            <button type="button" className="pc-btn pc-btn-primary" onClick={() => navigate(ROUTES.PEDIATRA_PACIENTES)}>
              Registrar / ver pacientes
            </button>
            <button type="button" className="pc-btn pc-btn-secondary" onClick={() => navigate(ROUTES.PEDIATRA_CONSULTA_NEW)}>
              Registrar consulta
            </button>
            <button type="button" className="pc-btn pc-btn-outline" onClick={() => navigate(ROUTES.PEDIATRA_AGENDA)}>
              Crear / ver citas
            </button>
          </div>
        </section>

        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h3 className="pc-section-title" style={{ marginBottom: 0 }}>Citas de hoy</h3>
            <Link to={ROUTES.PEDIATRA_AGENDA} className="pc-help">Ver agenda</Link>
          </div>

          {stats.todayList.length === 0 ? (
            <EmptyState
              title="No hay citas hoy"
              message="Cuando haya citas programadas para hoy aparecerán aquí."
              action={() => navigate(ROUTES.PEDIATRA_AGENDA)}
              actionLabel="Ir a citas"
            />
          ) : (
            <div className="pc-list">
              {stats.todayList.map((cita) => (
                <Link key={cita.id} to={`/pediatra/citas/${cita.id}`} className="pc-list-item">
                  <div>
                    <strong>{cita.menorNombre || 'Paciente'}</strong>
                    <div className="pc-help">
                      {cita.inicio ? new Date(cita.inicio).toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' }) : 'Sin hora'}
                    </div>
                  </div>
                  <StatusBadge status={cita.estado || 'pendiente'} />
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
