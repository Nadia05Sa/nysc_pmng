import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { growthService } from '../../services';
import { Alert, EmptyState, LoadingState } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';

function SimpleChart({ points, label, unit }) {
  if (!points.length) return null;
  const values = points.map((p) => p.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const width = 320;
  const height = 120;
  const path = points
    .map((p, index) => {
      const x = points.length === 1 ? width / 2 : (index / (points.length - 1)) * (width - 24) + 12;
      const y = height - 16 - ((p.value - min) / span) * (height - 32);
      return `${index === 0 ? 'M' : 'L'}${x},${y}`;
    })
    .join(' ');

  return (
    <div className="pc-card pc-chart-card">
      <h4 className="pc-section-title">{label}</h4>
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="120" role="img" aria-label={`Gráfica de ${label}`}>
        <path d={path} fill="none" stroke="#9B82B6" strokeWidth="3" strokeLinecap="round" />
        {points.map((p, index) => {
          const x = points.length === 1 ? width / 2 : (index / (points.length - 1)) * (width - 24) + 12;
          const y = height - 16 - ((p.value - min) / span) * (height - 32);
          return <circle key={`${p.fecha}-${index}`} cx={x} cy={y} r="4" fill="#3B2C35" />;
        })}
      </svg>
      <p className="pc-help">
        Solo mediciones registradas ({unit}). Sin percentiles ni diagnósticos automáticos.
      </p>
    </div>
  );
}

export default function Crecimiento() {
  const { minorId } = useParams();
  const navigate = useNavigate();
  const [mediciones, setMediciones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [success, setSuccess] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ fecha: '', pesoKg: '', tallaCm: '', perimetroCefalicoCm: '', notas: '' });
  const [submitting, setSubmitting] = useState(false);

  const load = () =>
    growthService.list(minorId).then((data) => {
      setMediciones(Array.isArray(data) ? data : data.data || []);
    });

  useEffect(() => {
    if (!minorId) {
      setLoading(false);
      return;
    }
    load()
      .catch((err) => setError(err.message || 'No se pudieron cargar las mediciones'))
      .finally(() => setLoading(false));
  }, [minorId]);

  const sorted = useMemo(
    () => [...mediciones].sort((a, b) => String(a.fecha || '').localeCompare(String(b.fecha || ''))),
    [mediciones],
  );

  const pesoPoints = sorted
    .map((m) => ({ fecha: m.fecha, value: Number(m.pesoKg ?? m.peso) }))
    .filter((p) => Number.isFinite(p.value) && p.value > 0);
  const tallaPoints = sorted
    .map((m) => ({ fecha: m.fecha, value: Number(m.tallaCm ?? m.talla) }))
    .filter((p) => Number.isFinite(p.value) && p.value > 0);

  const validate = () => {
    const next = {};
    if (!form.fecha) next.fecha = 'La fecha es obligatoria.';
    const peso = Number(form.pesoKg);
    const talla = Number(form.tallaCm);
    if (!form.pesoKg || !(peso > 0)) next.pesoKg = 'El peso debe ser mayor que cero (kg).';
    if (!form.tallaCm || !(talla > 0)) next.tallaCm = 'La talla debe ser mayor que cero (cm).';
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
      await growthService.create(minorId, {
        fecha: form.fecha,
        pesoKg: form.pesoKg,
        tallaCm: form.tallaCm,
        perimetroCefalicoCm: form.perimetroCefalicoCm || null,
        notas: form.notas,
      });
      await load();
      setShowForm(false);
      setForm({ fecha: '', pesoKg: '', tallaCm: '', perimetroCefalicoCm: '', notas: '' });
      setSuccess('Medición guardada. Ya forma parte del historial.');
    } catch (err) {
      setError(err.message || 'No se pudo guardar la medición');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingState message="Cargando crecimiento…" />;

  return (
    <div>
      <PageHeader title="Crecimiento" subtitle="Gráficas e historial de mediciones registradas" />

      <div className="pc-demo-banner" role="note">
        La plataforma muestra registros y no sustituye la valoración profesional. No se calculan percentiles ni recomendaciones médicas.
      </div>

      {error && <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />}
      {success && <Alert message={success} variant="success" dismissible onDismiss={() => setSuccess('')} />}

      <div className="pc-actions-row">
        <button type="button" className="pc-btn pc-btn-primary" onClick={() => setShowForm((v) => !v)}>
          {showForm ? 'Ocultar formulario' : 'Agregar medición'}
        </button>
        <button type="button" className="pc-btn pc-btn-outline" onClick={() => navigate('/pediatra/pacientes')}>
          Volver
        </button>
      </div>

      {showForm && (
        <form className="pc-panel" onSubmit={handleSubmit} noValidate>
          <h3 className="pc-section-title">Nueva medición</h3>
          <div className="pc-form-grid">
            <div className="pc-field">
              <label className="pc-label pc-required" htmlFor="fecha">Fecha</label>
              <input id="fecha" type="date" className="pc-input" value={form.fecha} onChange={(e) => setForm({ ...form, fecha: e.target.value })} />
              {fieldErrors.fecha && <div className="pc-field-error" role="alert">{fieldErrors.fecha}</div>}
            </div>
            <div className="pc-field">
              <label className="pc-label pc-required" htmlFor="peso">Peso (kg)</label>
              <input id="peso" type="number" step="0.01" min="0.01" className="pc-input" value={form.pesoKg} onChange={(e) => setForm({ ...form, pesoKg: e.target.value })} />
              {fieldErrors.pesoKg && <div className="pc-field-error" role="alert">{fieldErrors.pesoKg}</div>}
            </div>
            <div className="pc-field">
              <label className="pc-label pc-required" htmlFor="talla">Talla (cm)</label>
              <input id="talla" type="number" step="0.1" min="0.1" className="pc-input" value={form.tallaCm} onChange={(e) => setForm({ ...form, tallaCm: e.target.value })} />
              {fieldErrors.tallaCm && <div className="pc-field-error" role="alert">{fieldErrors.tallaCm}</div>}
            </div>
            <div className="pc-field">
              <label className="pc-label" htmlFor="pc">Perímetro cefálico (cm)</label>
              <input id="pc" type="number" step="0.1" className="pc-input" value={form.perimetroCefalicoCm} onChange={(e) => setForm({ ...form, perimetroCefalicoCm: e.target.value })} />
            </div>
            <div className="pc-field pc-field-span">
              <label className="pc-label" htmlFor="notas">Notas</label>
              <input id="notas" className="pc-input" value={form.notas} onChange={(e) => setForm({ ...form, notas: e.target.value })} />
            </div>
          </div>
          <div className="pc-sticky-actions">
            <button type="submit" className="pc-btn pc-btn-primary pc-btn-block" disabled={submitting}>
              {submitting ? 'Guardando…' : 'Guardar medición'}
            </button>
            <button type="button" className="pc-btn pc-btn-outline pc-btn-block" onClick={() => setShowForm(false)} disabled={submitting}>
              Cancelar
            </button>
          </div>
        </form>
      )}

      <div className="pc-cards-stack">
        <SimpleChart points={pesoPoints} label="Peso por fecha" unit="kg" />
        <SimpleChart points={tallaPoints} label="Talla por fecha" unit="cm" />
      </div>

      {sorted.length === 0 ? (
        <EmptyState title="No hay mediciones" message="Agrega la primera medición de crecimiento." />
      ) : (
        <div className="pc-panel">
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Peso (kg)</th>
                  <th>Talla (cm)</th>
                  <th>PC (cm)</th>
                  <th>Notas</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((m) => (
                  <tr key={m.id}>
                    <td>{m.fecha || 'Sin fecha'}</td>
                    <td>{m.pesoKg ?? m.peso ?? '—'}</td>
                    <td>{m.tallaCm ?? m.talla ?? '—'}</td>
                    <td>{m.perimetroCefalicoCm ?? '—'}</td>
                    <td>{m.notas || '—'}</td>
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
