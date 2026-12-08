import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { vaccinationService } from '../../services';
import { Alert, EmptyState, LoadingState } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';

export default function Vacunacion() {
  const { minorId } = useParams();
  const navigate = useNavigate();
  const [vacunas, setVacunas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [form, setForm] = useState({
    vacuna: '',
    dosis: '',
    fecha: '',
    lote: '',
    lugar: '',
    observaciones: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const load = () =>
    vaccinationService.list(minorId).then((data) => {
      setVacunas(Array.isArray(data) ? data : data.data || []);
    });

  useEffect(() => {
    if (!minorId) {
      setLoading(false);
      return;
    }
    load()
      .catch((err) => setError(err.message || 'No se pudo cargar el historial de vacunación'))
      .finally(() => setLoading(false));
  }, [minorId]);

  const setValue = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setFieldErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!form.vacuna.trim()) next.vacuna = 'La vacuna es obligatoria.';
    if (!form.dosis.trim()) next.dosis = 'La dosis es obligatoria.';
    if (!form.fecha) next.fecha = 'La fecha de aplicación es obligatoria.';
    if (!form.lote.trim()) next.lote = 'El lote es obligatorio.';
    if (!form.lugar.trim()) next.lugar = 'El lugar de aplicación es obligatorio.';
    setFieldErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!validate()) return;
    setSubmitting(true);
    try {
      await vaccinationService.create(minorId, {
        vacuna: form.vacuna,
        dosis: form.dosis,
        fecha: form.fecha,
        lote: form.lote,
        lugar: form.lugar,
        notas: form.observaciones,
      });
      await load();
      setShowForm(false);
      setForm({ vacuna: '', dosis: '', fecha: '', lote: '', lugar: '', observaciones: '' });
      setSuccess('Aplicación registrada. El historial ya está actualizado.');
    } catch (err) {
      setError(err.message || 'No se pudo registrar la vacuna');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingState message="Cargando vacunación…" />;

  return (
    <div className="pc-stack">
      <PageHeader title="Vacunación" subtitle="Historial y registro de aplicación" />

      {error && <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />}
      {success && <Alert message={success} variant="success" dismissible onDismiss={() => setSuccess('')} />}

      <div className="pc-actions-row">
        <button type="button" className="pc-btn pc-btn-primary" onClick={() => setShowForm((v) => !v)}>
          {showForm ? 'Ocultar formulario' : 'Registrar aplicación'}
        </button>
        <button type="button" className="pc-btn pc-btn-outline" onClick={() => navigate('/pediatra/vacunas')}>
          Volver
        </button>
      </div>

      {showForm && (
        <form className="pc-panel" onSubmit={handleSubmit} noValidate>
          <h3 className="pc-section-title">Nueva aplicación</h3>
          <div className="pc-form-grid">
            <div className="pc-field">
              <label className="pc-label pc-required" htmlFor="v-vacuna">Vacuna</label>
              <input id="v-vacuna" className="pc-input" value={form.vacuna} onChange={setValue('vacuna')} />
              {fieldErrors.vacuna && <div className="pc-field-error" role="alert">{fieldErrors.vacuna}</div>}
            </div>
            <div className="pc-field">
              <label className="pc-label pc-required" htmlFor="v-dosis">Dosis</label>
              <input id="v-dosis" className="pc-input" value={form.dosis} onChange={setValue('dosis')} />
              {fieldErrors.dosis && <div className="pc-field-error" role="alert">{fieldErrors.dosis}</div>}
            </div>
            <div className="pc-field">
              <label className="pc-label pc-required" htmlFor="v-fecha">Fecha de aplicación</label>
              <input id="v-fecha" type="date" className="pc-input" value={form.fecha} onChange={setValue('fecha')} />
              {fieldErrors.fecha && <div className="pc-field-error" role="alert">{fieldErrors.fecha}</div>}
            </div>
            <div className="pc-field">
              <label className="pc-label pc-required" htmlFor="v-lote">Lote</label>
              <input id="v-lote" className="pc-input" value={form.lote} onChange={setValue('lote')} />
              {fieldErrors.lote && <div className="pc-field-error" role="alert">{fieldErrors.lote}</div>}
            </div>
            <div className="pc-field pc-field-span">
              <label className="pc-label pc-required" htmlFor="v-lugar">Lugar de aplicación</label>
              <input id="v-lugar" className="pc-input" value={form.lugar} onChange={setValue('lugar')} />
              {fieldErrors.lugar && <div className="pc-field-error" role="alert">{fieldErrors.lugar}</div>}
            </div>
            <div className="pc-field pc-field-span">
              <label className="pc-label" htmlFor="v-obs">Observaciones</label>
              <textarea id="v-obs" className="pc-textarea" value={form.observaciones} onChange={setValue('observaciones')} />
            </div>
          </div>
          <div className="pc-sticky-actions">
            <div className="pc-actions-row">
              <button type="submit" className="pc-btn pc-btn-primary" disabled={submitting}>
                {submitting ? 'Guardando…' : 'Guardar aplicación'}
              </button>
              <button type="button" className="pc-btn pc-btn-outline" onClick={() => setShowForm(false)}>
                Cancelar
              </button>
            </div>
          </div>
        </form>
      )}

      {vacunas.length === 0 ? (
        <EmptyState title="No hay registros de vacunación" message="Agrega la primera aplicación." />
      ) : (
        <div className="pc-panel">
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead>
                <tr>
                  <th>Vacuna</th>
                  <th>Dosis</th>
                  <th>Fecha</th>
                  <th>Lote</th>
                  <th>Lugar / notas</th>
                </tr>
              </thead>
              <tbody>
                {vacunas.map((v) => (
                  <tr key={v.id}>
                    <td>{v.vacuna || '-'}</td>
                    <td>{v.dosis || '-'}</td>
                    <td>{v.fecha || '-'}</td>
                    <td>{v.lote || '-'}</td>
                    <td>{v.lugar || v.notas || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
