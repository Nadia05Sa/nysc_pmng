import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { appointmentService, minorService, userService } from '../../services';
import { Alert, LoadingState } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';
import { useAuth } from '../../hooks/useAuth';
import { ROUTES } from '../../types';

function toApiDateTime(value) {
  if (!value) return value;
  return value.length === 16 ? `${value}:00` : value;
}

export default function NuevaCita() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [pacientes, setPacientes] = useState([]);
  const [form, setForm] = useState({
    menorId: '',
    pediatraId: '',
    inicio: '',
    fin: '',
    motivo: '',
    duracion: '30',
    estado: 'PROGRAMADA',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [booting, setBooting] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [occupied, setOccupied] = useState(false);

  useEffect(() => {
    Promise.all([
      minorService.listForPediatra().catch(() => []),
      userService.listPediatras().catch(() => []),
    ])
      .then(([minors]) => {
        setPacientes(Array.isArray(minors) ? minors : []);
        setForm((prev) => ({ ...prev, pediatraId: String(user?.id || prev.pediatraId || '') }));
      })
      .finally(() => setBooting(false));
  }, [user?.id]);

  useEffect(() => {
    if (!form.pediatraId || !form.inicio) {
      setOccupied(false);
      return;
    }
    appointmentService.availability(form.pediatraId)
      .then((data) => {
        const slots = Array.isArray(data) ? data : data?.ocupados || [];
        const start = new Date(form.inicio).getTime();
        setOccupied(slots.some((slot) => {
          const slotStart = new Date(slot.inicio || slot).getTime();
          return Number.isFinite(slotStart) && Math.abs(slotStart - start) < 60 * 1000;
        }));
      })
      .catch(() => setOccupied(false));
  }, [form.pediatraId, form.inicio]);

  const setValue = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setFieldErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!form.menorId) next.menorId = 'Selecciona un paciente.';
    if (!form.inicio) next.inicio = 'Indica fecha y hora.';
    if (!form.fin) next.fin = 'Indica la hora de fin.';
    if (!form.motivo.trim()) next.motivo = 'El motivo es obligatorio.';
    if (form.inicio && form.fin && new Date(form.fin) <= new Date(form.inicio)) {
      next.fin = 'La hora de fin debe ser posterior al inicio.';
    }
    if (occupied) next.inicio = 'Ese horario ya está ocupado.';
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
        pediatraId: Number(form.pediatraId || user?.id),
        inicio: toApiDateTime(form.inicio),
        fin: toApiDateTime(form.fin),
        motivo: form.motivo,
        estado: form.estado,
        duracionMinutos: Number(form.duracion) || 30,
      });
      setSuccess('Cita guardada. Revisa el detalle o vuelve a la agenda.');
    } catch (err) {
      setError(err.message || 'No se pudo crear la cita. Verifica la disponibilidad.');
    } finally {
      setLoading(false);
    }
  };

  if (booting) return <LoadingState message="Cargando formulario…" />;

  return (
    <div className="pc-stack">
      <PageHeader title="Crear cita" subtitle="Valida disponibilidad antes de guardar" />

      {occupied && (
        <div className="pc-alert pc-alert-warning" role="alert">
          <span className="pc-alert__icon" aria-hidden="true">⚠</span>
          <div className="pc-alert__body">
            <strong className="pc-alert__title">Horario ocupado</strong>
            <div className="pc-alert__message">Elige otro horario disponible antes de guardar.</div>
          </div>
        </div>
      )}

      {error && <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />}
      {success && <Alert message={success} variant="success" dismissible onDismiss={() => setSuccess('')} />}

      <form className="pc-panel" onSubmit={handleSubmit} noValidate>
        <div className="pc-form-grid">
          <div className="pc-field">
            <label className="pc-label pc-required" htmlFor="pc-menor">Paciente</label>
            <select id="pc-menor" className="pc-select" value={form.menorId} onChange={setValue('menorId')}>
              <option value="">Seleccionar paciente</option>
              {pacientes.map((p) => <option key={p.id} value={p.id}>{p.nombre}</option>)}
            </select>
            {fieldErrors.menorId && <div className="pc-field-error" role="alert">{fieldErrors.menorId}</div>}
          </div>
          <div className="pc-field">
            <label className="pc-label" htmlFor="pc-estado">Estado</label>
            <select id="pc-estado" className="pc-select" value={form.estado} onChange={setValue('estado')}>
              <option value="PROGRAMADA">Programada</option>
              <option value="CONFIRMADA">Confirmada</option>
              <option value="PENDIENTE">Pendiente</option>
            </select>
          </div>
          <div className="pc-field">
            <label className="pc-label pc-required" htmlFor="pc-inicio">Fecha y hora</label>
            <input id="pc-inicio" type="datetime-local" className="pc-input" value={form.inicio} onChange={setValue('inicio')} />
            {fieldErrors.inicio && <div className="pc-field-error" role="alert">{fieldErrors.inicio}</div>}
          </div>
          <div className="pc-field">
            <label className="pc-label pc-required" htmlFor="pc-fin">Fin</label>
            <input id="pc-fin" type="datetime-local" className="pc-input" value={form.fin} onChange={setValue('fin')} />
            {fieldErrors.fin && <div className="pc-field-error" role="alert">{fieldErrors.fin}</div>}
          </div>
          <div className="pc-field">
            <label className="pc-label" htmlFor="pc-dur">Duración (min)</label>
            <select id="pc-dur" className="pc-select" value={form.duracion} onChange={setValue('duracion')}>
              <option value="20">20</option>
              <option value="30">30</option>
              <option value="45">45</option>
              <option value="60">60</option>
            </select>
          </div>
          <div className="pc-field pc-field-span">
            <label className="pc-label pc-required" htmlFor="pc-motivo">Motivo</label>
            <textarea id="pc-motivo" className="pc-textarea" value={form.motivo} onChange={setValue('motivo')} />
            {fieldErrors.motivo && <div className="pc-field-error" role="alert">{fieldErrors.motivo}</div>}
          </div>
        </div>

        <div className="pc-sticky-actions">
          <div className="pc-actions-row">
            <button type="submit" className="pc-btn pc-btn-primary" disabled={loading || occupied || !pacientes.length}>
              {loading ? 'Guardando…' : 'Guardar cita'}
            </button>
            <button type="button" className="pc-btn pc-btn-outline" onClick={() => navigate(ROUTES.PEDIATRA_AGENDA)}>
              Cancelar
            </button>
          </div>
          {success && (
            <div className="pc-actions-row">
              <button type="button" className="pc-btn pc-btn-secondary" onClick={() => navigate(ROUTES.PEDIATRA_AGENDA)}>
                Ir a la agenda
              </button>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
