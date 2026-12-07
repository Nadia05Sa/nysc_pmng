import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { minorService } from '../../services';
import { Button, LoadingState, Alert } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';

export default function RegistrarMenor() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nombre: '',
    fechaNacimiento: '',
    genero: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await minorService.create({
        nombre: form.nombre,
        fechaNacimiento: form.fechaNacimiento,
        genero: form.genero,
      });
      setSuccess('Menor registrado correctamente');
      setTimeout(() => navigate('/tutor/menores'), 1500);
    } catch (err) {
      setError(err.message || 'No se pudo registrar el menor');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingState message="Registrando menor..." />;

  return (
    <div className="container py-4">
      <PageHeader title="Registrar menor" subtitle="Completa los datos del menor" />
      {error && <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />}
      {success && <Alert message={success} variant="success" dismissible onDismiss={() => setSuccess('')} />}
      <form onSubmit={handleSubmit} className="row g-3">
        <div className="col-md-6">
          <label className="form-label">Nombre completo</label>
          <input type="text" className="form-control" value={form.nombre} onChange={handleChange('nombre')} required />
        </div>
        <div className="col-md-6">
          <label className="form-label">Fecha de nacimiento</label>
          <input type="date" className="form-control" value={form.fechaNacimiento} onChange={handleChange('fechaNacimiento')} required />
        </div>
        <div className="col-md-6">
          <label className="form-label">Género</label>
          <select className="form-select" value={form.genero} onChange={handleChange('genero')} required>
            <option value="">Seleccionar</option>
            <option value="M">Masculino</option>
            <option value="F">Femenino</option>
            <option value="O">Otro</option>
          </select>
        </div>
        <div className="col-12 mt-4">
          <Button variant="primary" type="submit" loading={loading}>Guardar menor</Button>
          <button type="button" className="btn btn-outline-secondary ms-2" onClick={() => navigate('/tutor/menores')}>Cancelar</button>
        </div>
      </form>
    </div>
  );
}
