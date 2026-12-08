import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { appointmentService, minorService, userService } from '../../services';
import { Alert, LoadingState } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';
import { ROUTES } from '../../types';

function toApiDateTime(value) {
  if (!value) return value;
  return value.length === 16 ? `${value}:00` : value;
}

export default function NuevaCita() {
  const navigate = useNavigate();
  const [menores, setMenores] = useState([]);
  const [pediatras, setPediatras] = useState([]);
  const [availability, setAvailability] = useState([]);
  const [form, setForm] = useState({
    menorId: '',
    pediatraId: '',
    inicio: '',
    fin: '',
    motivo: '',
    duracion: '30',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [booting, setBooting] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    Promise.all([
      minorService.list().catch(() => []),
      userService.listPediatras().catch(() => []),
    ])
      .then(([menoresData, pediatrasData]) => {
        setMenores(Array.isArray(menoresData) ? menoresData : []);
        setPediatras(Array.isArray(pediatrasData) ? pediatrasData : []);
      })
      .finally(() => setBooting(false));
  }, []);

  useEffect(() => {
    if (!form.pediatraId) {
      setAvailability([]);
      return;
    }
    appointmentService.availability(form.pediatraId)
      .then((data) => setAvailability(Array.isArray(data) ? data : data?.ocupados || []))
      .catch(() => setAvailability([]));
  }, [form.pediatraId]);

  const setValue = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setFieldErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!form.menorId) next.menorId = 'Selecciona un menor.';
    if (!form.pediatraId) next.pediatraId = 'Selecciona un pediatra.';
    if (!form.inicio) next.inicio = 'Indica fecha y hora de inicio.';
    if (!form.fin) next.fin = 'Indica fecha y hora de fin.';
    if (!form.motivo.trim()) next.motivo = 'El motivo es obligatorio.';
    if (form.inicio && form.fin && new Date(form.fin) <= new Date(form.inicio)) {
      next.fin = 'La hora de fin debe ser posterior al inicio.';
    }
    setFieldErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!validate()) return;
    setLoading(true);
    try {
      await appointmentService.create({
        menorId: Number(form.menorId),
        pediatraId: Number(form.pediatraId),
        inicio: toApiDateTime(form.inicio),
        fin: toApiDateTime(form.fin),
        motivo: form.motivo,
        duracionMinutos: Number(form.duracion) || 30,
      });
      setSuccess('Solicitud enviada. Conserva su estado hasta que el consultorio confirme el cambio.');
    } catch (err) {
      setError(err.message || 'No se pudo solicitar la cita. El horario podría estar ocupado.');
    } finally {
      setLoading(false);
    }
  };

  if (booting) return <LoadingState message="Cargando formulario…" />;

  return (
    <div className="pc-stack">
      <PageHeader title="Solicitar cita" subtitle="Selecciona menor, pediatra y horario" />

      <div className="pc-alert pc-alert-info" role="status">
        <span className="pc-alert__icon" aria-hidden="true">ℹ</span>
        <div className="pc-alert__body">
          <strong className="pc-alert__title">Solicitud ≠ confirmación</strong>
          <div className="pc-alert__message">
            Enviar la solicitud no cambia automáticamente la cita. Valida disponibilidad antes de guardar.
          </div>
        </div>
      </div>

      {availability.length > 0 && (
        <div className="pc-alert pc-alert-warning" role="status">
          <span className="pc-alert__icon" aria-hidden="true">⚠</span>
          <div className="pc-alert__body">
            <strong className="pc-alert__title">Horarios ocupados</strong>
            <div className="pc-alert__message">
              Hay {availability.length} horario(s) marcados como no disponibles para este pediatra.
            </div>
          </div>
        </div>
      )}

      {error && <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />}
      {success && <Alert message={success} variant="success" dismissible onDismiss={() => setSuccess('')} />}

      <form className="pc-panel" onSubmit={handleSubmit} noValidate>
        <div className="pc-form-grid">
          <div className="pc-field">
            <label className="pc-label pc-required" htmlFor="n-menor">Menor</label>
            <select id="n-menor" className="pc-select" value={form.menorId} onChange={setValue('menorId')}>
              <option value="">Seleccionar menor</option>
              {menores.map((m) => <option key={m.id} value={m.id}>{m.nombre}</option>)}
            </select>
            {fieldErrors.menorId && <div className="pc-field-error" role="alert">{fieldErrors.menorId}</div>}
            {!menores.length && <p className="pc-field-error">Primero registra un menor.</p>}
          </div>
          <div className="pc-field">
            <label className="pc-label pc-required" htmlFor="n-ped">Pediatra</label>
            <select id="n-ped" className="pc-select" value={form.pediatraId} onChange={setValue('pediatraId')}>
              <option value="">Seleccionar pediatra</option>
              {pediatras.map((p) => <option key={p.id} value={p.id}>{p.nombre}</option>)}
            </select>
            {fieldErrors.pediatraId && <div className="pc-field-error" role="alert">{fieldErrors.pediatraId}</div>}
          </div>
          <div className="pc-field">
            <label className="pc-label pc-required" htmlFor="n-inicio">Fecha y hora de inicio</label>
            <input id="n-inicio" type="datetime-local" className="pc-input" value={form.inicio} onChange={setValue('inicio')} />
            {fieldErrors.inicio && <div className="pc-field-error" role="alert">{fieldErrors.inicio}</div>}
          </div>
          <div className="pc-field">
            <label className="pc-label pc-required" htmlFor="n-fin">Fecha y hora de fin</label>
            <input id="n-fin" type="datetime-local" className="pc-input" value={form.fin} onChange={setValue('fin')} />
            {fieldErrors.fin && <div className="pc-field-error" role="alert">{fieldErrors.fin}</div>}
          </div>
          <div className="pc-field">
            <label className="pc-label" htmlFor="n-dur">Duración (minutos)</label>
            <select id="n-dur" className="pc-select" value={form.duracion} onChange={setValue('duracion')}>
              <option value="20">20</option>
              <option value="30">30</option>
              <option value="45">45</option>
              <option value="60">60</option>
            </select>
          </div>
          <div className="pc-field pc-field-span">
            <label className="pc-label pc-required" htmlFor="n-motivo">Motivo</label>
            <textarea id="n-motivo" className="pc-textarea" value={form.motivo} onChange={setValue('motivo')} />
            {fieldErrors.motivo && <div className="pc-field-error" role="alert">{fieldErrors.motivo}</div>}
          </div>
        </div>

        <div className="pc-sticky-actions">
          <div className="pc-actions-row">
            <button type="submit" className="pc-btn pc-btn-primary" disabled={loading || !menores.length || !pediatras.length}>
              {loading ? 'Enviando…' : 'Enviar solicitud'}
            </button>
            <button type="button" className="pc-btn pc-btn-outline" onClick={() => navigate(ROUTES.TUTOR_CITAS)}>
              Cancelar
            </button>
          </div>
          {success && (
            <div className="pc-actions-row">
              <button type="button" className="pc-btn pc-btn-secondary" onClick={() => navigate(ROUTES.TUTOR_CITAS)}>
                Ver mis citas
              </button>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
