import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { consultationService } from '../../services';
import { Button, LoadingState, Alert } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';

export default function RegistrarConsulta() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    menorId: '',
    diagnostico: '',
    tratamiento: '',
    observaciones: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await consultationService.create({
        menor: { id: form.menorId },
        diagnostico: form.diagnostico,
        tratamiento: form.tratamiento,
        observaciones: form.observaciones,
      });
      setSuccess('Consulta registrada correctamente');
      setTimeout(() => navigate('/pediatra/pacientes'), 1500);
    } catch (err) {
      setError(err.message || 'No se pudo registrar la consulta');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingState message="Guardando consulta..." />;

  return (
    <div className="container py-4">
      <PageHeader title="Registrar consulta" subtitle="Formulario clínico" />
      {error && <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />}
      {success && <Alert message={success} variant="success" dismissible onDismiss={() => setSuccess('')} />}
      <form onSubmit={handleSubmit} className="row g-3">
        <div className="col-md-6">
          <label className="form-label">Paciente (ID del menor)</label>
          <input type="number" className="form-control" value={form.menorId} onChange={(e) => setForm({ ...form, menorId: e.target.value })} required />
        </div>
        <div className="col-md-6">
          <label className="form-label">Diagnóstico</label>
          <input type="text" className="form-control" value={form.diagnostico} onChange={(e) => setForm({ ...form, diagnostico: e.target.value })} required />
        </div>
        <div className="col-12">
          <label className="form-label">Tratamiento</label>
          <textarea className="form-control" rows={3} value={form.tratamiento} onChange={(e) => setForm({ ...form, tratamiento: e.target.value })} required />
        </div>
        <div className="col-12">
          <label className="form-label">Observaciones</label>
          <textarea className="form-control" rows={3} value={form.observaciones} onChange={(e) => setForm({ ...form, observaciones: e.target.value })} />
        </div>
        <div className="col-12 mt-4">
          <Button variant="primary" type="submit" loading={loading}>Guardar consulta</Button>
          <button type="button" className="btn btn-outline-secondary ms-2" onClick={() => navigate('/pediatra/pacientes')}>Cancelar</button>
        </div>
      </form>
    </div>
  );
}
