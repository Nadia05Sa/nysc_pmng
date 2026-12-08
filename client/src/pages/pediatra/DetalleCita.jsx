import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { appointmentService } from '../../services';
import { Alert, LoadingState, StatusBadge } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';
import { ROUTES } from '../../types';

function toApiDateTime(value) {
  if (!value) return value;
  return value.length === 16 ? `${value}:00` : value;
}

export default function DetalleCita() {
  const { appointmentId } = useParams();
  const navigate = useNavigate();
  const [cita, setCita] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [reschedule, setReschedule] = useState({ inicio: '', fin: '' });
  const [saving, setSaving] = useState(false);

  const load = () =>
    appointmentService.get(appointmentId).then((data) => setCita(data));

  useEffect(() => {
    load()
      .catch((err) => setError(err.message || 'No se pudo cargar la cita'))
      .finally(() => setLoading(false));
  }, [appointmentId]);

  const onCancel = async () => {
    if (!window.confirm('¿Cancelar esta cita?')) return;
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      await appointmentService.cancel(cita.id);
      await load();
      setSuccess('Cita cancelada.');
    } catch (err) {
      setError(err.message || 'No se pudo cancelar la cita');
    } finally {
      setSaving(false);
    }
  };

  const onReschedule = async (e) => {
    e.preventDefault();
    if (!reschedule.inicio || !reschedule.fin) {
      setError('Indica el nuevo horario completo.');
      return;
    }
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      await appointmentService.reschedule(cita.id, {
        inicio: toApiDateTime(reschedule.inicio),
        fin: toApiDateTime(reschedule.fin),
      });
      await load();
      setSuccess('Cita reprogramada.');
      setReschedule({ inicio: '', fin: '' });
    } catch (err) {
      setError(err.message || 'No se pudo reprogramar. El horario podría estar ocupado.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingState message="Cargando cita…" />;
  if (error && !cita) return <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />;
  if (!cita) return null;

  const inicio = cita.inicio ? new Date(cita.inicio).toLocaleString('es-MX') : '-';
  const fin = cita.fin ? new Date(cita.fin).toLocaleString('es-MX') : '-';

  return (
    <div className="pc-stack">
      <PageHeader title="Detalle de cita" subtitle={inicio} />

      {error && <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />}
      {success && <Alert message={success} variant="success" dismissible onDismiss={() => setSuccess('')} />}

      <div className="pc-page-grid">
        <section className="pc-panel">
          <h3 className="pc-section-title">Cita #{cita.id}</h3>
          <div className="pc-form-grid">
            <div className="pc-field">
              <span className="pc-label">Paciente</span>
              <p className="pc-value">{cita.menorNombre || '—'}</p>
            </div>
            <div className="pc-field">
              <span className="pc-label">Estado</span>
              <StatusBadge status={cita.estado || 'pendiente'} />
            </div>
            <div className="pc-field">
              <span className="pc-label">Inicio</span>
              <p className="pc-value">{inicio}</p>
            </div>
            <div className="pc-field">
              <span className="pc-label">Fin</span>
              <p className="pc-value">{fin}</p>
            </div>
            <div className="pc-field pc-field-span">
              <span className="pc-label">Motivo</span>
              <p className="pc-value">{cita.motivo || '—'}</p>
            </div>
          </div>
        </section>

        <section className="pc-panel">
          <h3 className="pc-section-title">Cambios</h3>
          <form className="pc-form-grid" onSubmit={onReschedule}>
            <div className="pc-field">
              <label className="pc-label" htmlFor="rs-inicio">Nuevo inicio</label>
              <input id="rs-inicio" type="datetime-local" className="pc-input" value={reschedule.inicio} onChange={(e) => setReschedule({ ...reschedule, inicio: e.target.value })} />
            </div>
            <div className="pc-field">
              <label className="pc-label" htmlFor="rs-fin">Nuevo fin</label>
              <input id="rs-fin" type="datetime-local" className="pc-input" value={reschedule.fin} onChange={(e) => setReschedule({ ...reschedule, fin: e.target.value })} />
            </div>
          </form>
          <div className="pc-stack-tight pc-form-footer">
            <button type="button" className="pc-btn pc-btn-primary pc-btn-block" disabled={saving} onClick={onReschedule}>
              {saving ? 'Guardando…' : 'Reprogramar'}
            </button>
            <button type="button" className="pc-btn pc-btn-danger pc-btn-block" disabled={saving} onClick={onCancel}>
              Cancelar cita
            </button>
            <button type="button" className="pc-btn pc-btn-outline pc-btn-block" onClick={() => navigate(ROUTES.PEDIATRA_AGENDA)}>
              Volver a la agenda
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
