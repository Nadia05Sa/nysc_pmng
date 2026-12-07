import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { appointmentService, minorService, userService } from '../../services';
import { Button, LoadingState, Alert } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';

function toApiDateTime(value) {
  if (!value) return value;
  return value.length === 16 ? `${value}:00` : value;
}

export default function NuevaCita() {
  const navigate = useNavigate();
  const [menores, setMenores] = useState([]);
  const [pediatras, setPediatras] = useState([]);
  const [form, setForm] = useState({ menorId: '', pediatraId: '', inicio: '', fin: '', motivo: '' });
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await appointmentService.create({
        menorId: Number(form.menorId),
        pediatraId: Number(form.pediatraId),
        inicio: toApiDateTime(form.inicio),
        fin: toApiDateTime(form.fin),
        motivo: form.motivo,
      });
      setSuccess('Cita confirmada correctamente.');
      setTimeout(() => navigate('/tutor/citas'), 1500);
    } catch (err) {
      setError(err.message || 'No se pudo solicitar la cita');
    } finally {
      setLoading(false);
    }
  };

  if (booting) return <LoadingState message="Cargando formulario..." />;
  if (loading) return <LoadingState message="Enviando solicitud..." />;

  return (
    <div className="container py-4">
      <PageHeader title="Nueva cita" subtitle="Selecciona menor, pediatra y horario" />
      {error && <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />}
      {success && <Alert message={success} variant="success" dismissible onDismiss={() => setSuccess('')} />}
      <form onSubmit={handleSubmit} className="row g-3">
        <div className="col-md-6">
          <label className="form-label">Menor</label>
          <select className="form-select" value={form.menorId} onChange={(e) => setForm({ ...form, menorId: e.target.value })} required>
            <option value="">Seleccionar menor</option>
            {menores.map((m) => (
              <option key={m.id} value={m.id}>{m.nombre}</option>
            ))}
          </select>
          {menores.length === 0 && <div className="form-text text-danger">Primero registra un menor.</div>}
        </div>
        <div className="col-md-6">
          <label className="form-label">Pediatra</label>
          <select className="form-select" value={form.pediatraId} onChange={(e) => setForm({ ...form, pediatraId: e.target.value })} required>
            <option value="">Seleccionar pediatra</option>
            {pediatras.map((p) => (
              <option key={p.id} value={p.id}>{p.nombre}</option>
            ))}
          </select>
          {pediatras.length === 0 && <div className="form-text text-danger">No hay pediatras disponibles.</div>}
        </div>
        <div className="col-md-6">
          <label className="form-label">Fecha y hora inicio</label>
          <input type="datetime-local" className="form-control" value={form.inicio} onChange={(e) => setForm({ ...form, inicio: e.target.value })} required />
        </div>
        <div className="col-md-6">
          <label className="form-label">Fecha y hora fin</label>
          <input type="datetime-local" className="form-control" value={form.fin} onChange={(e) => setForm({ ...form, fin: e.target.value })} required />
        </div>
        <div className="col-12">
          <label className="form-label">Motivo</label>
          <textarea className="form-control" rows={3} value={form.motivo} onChange={(e) => setForm({ ...form, motivo: e.target.value })} required />
        </div>
        <div className="col-12 mt-4">
          <Button variant="primary" type="submit" loading={loading} disabled={!menores.length || !pediatras.length}>
            Solicitar cita
          </Button>
          <button type="button" className="btn btn-outline-secondary ms-2" onClick={() => navigate('/tutor/citas')}>Cancelar</button>
        </div>
      </form>
    </div>
  );
}
