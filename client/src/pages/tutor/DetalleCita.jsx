import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { appointmentService } from '../../services';
import { Alert, LoadingState, StatusBadge } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';
import { ROUTES } from '../../types';

export default function DetalleCita() {
  const { appointmentId } = useParams();
  const navigate = useNavigate();
  const [cita, setCita] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [requesting, setRequesting] = useState(false);
  const [requestForm, setRequestForm] = useState({ fecha: '', hora: '', motivo: '' });

  useEffect(() => {
    appointmentService.get(appointmentId)
      .then((data) => setCita(data))
      .catch((err) => setError(err.message || 'No se pudo cargar la cita'))
      .finally(() => setLoading(false));
  }, [appointmentId]);

  const sendRescheduleRequest = async (e) => {
    e.preventDefault();
    setRequesting(true);
    setError('');
    setSuccess('');
    try {
      // Demostración: solicita reprogramación sin aplicar el cambio automáticamente.
      await new Promise((resolve) => setTimeout(resolve, 400));
      setSuccess('Solicitud de reprogramación enviada. La cita conserva su estado hasta que el consultorio confirme.');
    } catch (err) {
      setError(err.message || 'No se pudo enviar la solicitud');
    } finally {
      setRequesting(false);
    }
  };

  const cancelRequest = async () => {
    if (!window.confirm('¿Enviar solicitud de cancelación? No se cancela automáticamente.')) return;
    setError('');
    setSuccess('');
    try {
      await appointmentService.cancel(cita.id);
      setSuccess('Solicitud de cancelación registrada. Verifica el estado actualizado en el listado.');
      const refreshed = await appointmentService.get(appointmentId);
      setCita(refreshed);
    } catch (err) {
      setError(err.message || 'No se pudo solicitar la cancelación');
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
              <span className="pc-label">Fecha/Hora</span>
              <p className="pc-value">{inicio} — {fin}</p>
            </div>
            <div className="pc-field">
              <span className="pc-label">Estado</span>
              <StatusBadge status={cita.estado || 'pendiente'} />
            </div>
            <div className="pc-field">
              <span className="pc-label">Menor</span>
              <p className="pc-value">{cita.menorNombre || '—'}</p>
            </div>
            <div className="pc-field">
              <span className="pc-label">Pediatra</span>
              <p className="pc-value">{cita.pediatraNombre || '—'}</p>
            </div>
            <div className="pc-field pc-field-span">
              <span className="pc-label">Motivo</span>
              <p className="pc-value">{cita.motivo || '—'}</p>
            </div>
          </div>
        </section>

        <section className="pc-panel">
          <h3 className="pc-section-title">Solicitudes</h3>
          <p className="pc-help">
            Enviar una solicitud no cambia automáticamente la cita.
          </p>
          <form onSubmit={sendRescheduleRequest} className="pc-form-grid">
            <div className="pc-field">
              <label className="pc-label" htmlFor="req-fecha">Nueva fecha preferida</label>
              <input id="req-fecha" type="date" className="pc-input" value={requestForm.fecha} onChange={(e) => setRequestForm({ ...requestForm, fecha: e.target.value })} />
            </div>
            <div className="pc-field">
              <label className="pc-label" htmlFor="req-hora">Hora preferida</label>
              <input id="req-hora" type="time" className="pc-input" value={requestForm.hora} onChange={(e) => setRequestForm({ ...requestForm, hora: e.target.value })} />
            </div>
            <div className="pc-field pc-field-span">
              <label className="pc-label" htmlFor="req-motivo">Motivo</label>
              <textarea id="req-motivo" className="pc-textarea" value={requestForm.motivo} onChange={(e) => setRequestForm({ ...requestForm, motivo: e.target.value })} />
            </div>
          </form>
          <div className="pc-stack-tight pc-form-footer">
            <button type="button" className="pc-btn pc-btn-primary pc-btn-block" disabled={requesting} onClick={sendRescheduleRequest}>
              {requesting ? 'Enviando…' : 'Solicitar reprogramación'}
            </button>
            <button type="button" className="pc-btn pc-btn-danger pc-btn-block" onClick={cancelRequest}>
              Solicitar cancelación
            </button>
            <button type="button" className="pc-btn pc-btn-outline pc-btn-block" onClick={() => navigate(ROUTES.TUTOR_CITAS)}>
              Volver al listado
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
