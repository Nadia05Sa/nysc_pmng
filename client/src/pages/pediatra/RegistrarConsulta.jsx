import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { consultationService, minorService } from '../../services';
import { Alert, LoadingState } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';
import { ROUTES } from '../../types';

export default function RegistrarConsulta() {
  const navigate = useNavigate();
  const [pacientes, setPacientes] = useState([]);
  const [booting, setBooting] = useState(true);
  const [form, setForm] = useState({
    menorId: '',
    fecha: '',
    motivo: '',
    observaciones: '',
    pesoKg: '',
    tallaCm: '',
    borrador: true,
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    minorService.listForPediatra()
      .then((data) => setPacientes(Array.isArray(data) ? data : []))
      .finally(() => setBooting(false));
  }, []);

  const setValue = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    setFieldErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!form.menorId) next.menorId = 'Selecciona un paciente.';
    if (!form.fecha) next.fecha = 'La fecha es obligatoria.';
    if (!form.motivo.trim()) next.motivo = 'El motivo es obligatorio.';
    if (form.pesoKg !== '' && !(Number(form.pesoKg) > 0)) next.pesoKg = 'El peso debe ser mayor que cero (kg).';
    if (form.tallaCm !== '' && !(Number(form.tallaCm) > 0)) next.tallaCm = 'La talla debe ser mayor que cero (cm).';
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
      await consultationService.create({
        menor: { id: Number(form.menorId) },
        fecha: form.fecha,
        motivo: form.motivo,
        diagnostico: form.motivo,
        tratamiento: '',
        observaciones: form.observaciones,
        pesoKg: form.pesoKg || null,
        tallaCm: form.tallaCm || null,
        borrador: form.borrador,
      });
      setSuccess(
        form.borrador
          ? 'Borrador guardado. Las mediciones no se incorporan al historial hasta guardar de forma definitiva.'
          : 'Consulta guardada correctamente.',
      );
    } catch (err) {
      setError(err.message || 'No se pudo registrar la consulta');
    } finally {
      setLoading(false);
    }
  };

  if (booting) return <LoadingState message="Cargando pacientes…" />;

  return (
    <div className="pc-stack">
      <PageHeader title="Registrar consulta" subtitle="Historial clínico del consultorio autorizado" />

      <div className="pc-demo-banner" role="note">
        Las mediciones del borrador no se incorporan al historial hasta guardar correctamente.
      </div>

      {error && <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />}
      {success && <Alert message={success} variant="success" dismissible onDismiss={() => setSuccess('')} />}

      <form className="pc-panel" onSubmit={handleSubmit} noValidate>
        <div className="pc-form-grid">
          <div className="pc-field">
            <label className="pc-label pc-required" htmlFor="c-paciente">Paciente</label>
            <select id="c-paciente" className="pc-select" value={form.menorId} onChange={setValue('menorId')}>
              <option value="">Seleccionar paciente</option>
              {pacientes.map((p) => (
                <option key={p.id} value={p.id}>{p.nombre}</option>
              ))}
            </select>
            {fieldErrors.menorId && <div className="pc-field-error" role="alert">{fieldErrors.menorId}</div>}
          </div>
          <div className="pc-field">
            <label className="pc-label pc-required" htmlFor="c-fecha">Fecha</label>
            <input id="c-fecha" type="date" className="pc-input" value={form.fecha} onChange={setValue('fecha')} />
            {fieldErrors.fecha && <div className="pc-field-error" role="alert">{fieldErrors.fecha}</div>}
          </div>
          <div className="pc-field pc-field-span">
            <label className="pc-label pc-required" htmlFor="c-motivo">Motivo</label>
            <input id="c-motivo" className="pc-input" value={form.motivo} onChange={setValue('motivo')} />
            {fieldErrors.motivo && <div className="pc-field-error" role="alert">{fieldErrors.motivo}</div>}
          </div>
          <div className="pc-field pc-field-span">
            <label className="pc-label" htmlFor="c-obs">Observaciones</label>
            <textarea id="c-obs" className="pc-textarea" value={form.observaciones} onChange={setValue('observaciones')} />
          </div>
          <div className="pc-field">
            <label className="pc-label" htmlFor="c-peso">Peso (kg)</label>
            <input id="c-peso" type="number" step="0.01" min="0.01" className="pc-input" value={form.pesoKg} onChange={setValue('pesoKg')} />
            {fieldErrors.pesoKg && <div className="pc-field-error" role="alert">{fieldErrors.pesoKg}</div>}
          </div>
          <div className="pc-field">
            <label className="pc-label" htmlFor="c-talla">Talla (cm)</label>
            <input id="c-talla" type="number" step="0.1" min="0.1" className="pc-input" value={form.tallaCm} onChange={setValue('tallaCm')} />
            {fieldErrors.tallaCm && <div className="pc-field-error" role="alert">{fieldErrors.tallaCm}</div>}
          </div>
          <div className="pc-field pc-field-span">
            <label className="pc-label" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input type="checkbox" checked={form.borrador} onChange={setValue('borrador')} />
              Guardar como borrador
            </label>
            <p className="pc-help">Desmarca para incorporar la consulta al historial clínico.</p>
          </div>
        </div>

        <div className="pc-sticky-actions">
          <div className="pc-actions-row">
            <button type="submit" className="pc-btn pc-btn-primary" disabled={loading || !pacientes.length}>
              {loading ? 'Guardando…' : 'Guardar consulta'}
            </button>
            <button type="button" className="pc-btn pc-btn-outline" onClick={() => navigate(ROUTES.PEDIATRA_CONSULTAS)}>
              Cancelar
            </button>
          </div>
          {success && (
            <div className="pc-actions-row">
              <button type="button" className="pc-btn pc-btn-secondary" onClick={() => navigate(ROUTES.PEDIATRA_PACIENTES)}>
                Ir a pacientes
              </button>
              <button type="button" className="pc-btn pc-btn-outline" onClick={() => navigate(ROUTES.PEDIATRA_CONSULTAS)}>
                Volver a consultas
              </button>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
