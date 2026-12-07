import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { vaccinationService } from '../../services';
import { LoadingState, EmptyState, Alert } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';

export default function Vacunacion() {
  const { minorId } = useParams();
  const navigate = useNavigate();
  const [vacunas, setVacunas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ vacuna: '', dosis: '', fecha: '', proximaDosis: '', lote: '', notas: '' });
  const [submitting, setSubmitting] = useState(false);

  const load = () => vaccinationService.list(minorId).then((data) => {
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await vaccinationService.create(minorId, {
        vacuna: form.vacuna,
        dosis: form.dosis,
        fecha: form.fecha,
        proximaDosis: form.proximaDosis || null,
        lote: form.lote,
        notas: form.notas,
      });
      await load();
      setShowForm(false);
      setForm({ vacuna: '', dosis: '', fecha: '', proximaDosis: '', lote: '', notas: '' });
    } catch (err) {
      setError(err.message || 'No se pudo registrar la vacuna');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingState />;

  return (
    <div className="container py-4">
      <PageHeader title="Vacunación" subtitle="Historial y registro" breadcrumb={[{ label: 'Pacientes', link: '/pediatra/pacientes' }, { label: 'Vacunación' }]} />
      {error && <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />}
      <div className="mb-3 d-flex gap-2">
        <button className="btn btn-primary" onClick={() => setShowForm((v) => !v)}>
          {showForm ? 'Ocultar formulario' : 'Agregar vacuna'}
        </button>
        <button className="btn btn-outline-secondary" onClick={() => navigate('/pediatra/pacientes')}>Volver</button>
      </div>
      {showForm && (
        <div className="card mb-3 shadow-sm">
          <div className="card-body">
            <h5 className="card-title">Nueva vacuna</h5>
            <form onSubmit={handleSubmit} className="row g-2">
              <div className="col-md-4">
                <label className="form-label">Vacuna</label>
                <input className="form-control" value={form.vacuna} onChange={(e) => setForm({ ...form, vacuna: e.target.value })} required />
              </div>
              <div className="col-md-2">
                <label className="form-label">Dosis</label>
                <input className="form-control" value={form.dosis} onChange={(e) => setForm({ ...form, dosis: e.target.value })} required />
              </div>
              <div className="col-md-3">
                <label className="form-label">Fecha</label>
                <input type="date" className="form-control" value={form.fecha} onChange={(e) => setForm({ ...form, fecha: e.target.value })} required />
              </div>
              <div className="col-md-3">
                <label className="form-label">Próxima dosis</label>
                <input type="date" className="form-control" value={form.proximaDosis} onChange={(e) => setForm({ ...form, proximaDosis: e.target.value })} />
              </div>
              <div className="col-md-6">
                <label className="form-label">Lote</label>
                <input className="form-control" value={form.lote} onChange={(e) => setForm({ ...form, lote: e.target.value })} />
              </div>
              <div className="col-md-6">
                <label className="form-label">Notas</label>
                <input className="form-control" value={form.notas} onChange={(e) => setForm({ ...form, notas: e.target.value })} />
              </div>
              <div className="col-12 mt-2">
                <button className="btn btn-primary" type="submit" disabled={submitting}>{submitting ? 'Guardando...' : 'Guardar'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
      {vacunas.length === 0 ? (
        <EmptyState title="No hay registros de vacunación" message="Agrega la primera vacuna." />
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead>
              <tr><th>Vacuna</th><th>Dosis</th><th>Fecha</th><th>Próxima dosis</th></tr>
            </thead>
            <tbody>
              {vacunas.map((v) => (
                <tr key={v.id}>
                  <td>{v.vacuna || '-'}</td>
                  <td>{v.dosis || '-'}</td>
                  <td>{v.fecha || '-'}</td>
                  <td>{v.proximaDosis || v.proxima_dosis || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
