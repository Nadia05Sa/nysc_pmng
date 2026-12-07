import { useState } from 'react';
import { Button, Alert } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';

export default function Configuracion() {
  const [config, setConfig] = useState({
    nombre_clinica: 'PediControl',
    direccion: '',
    telefono: '',
    email: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (field) => (e) => {
    setConfig({ ...config, [field]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await new Promise((r) => setTimeout(r, 800));
      setSuccess('Configuración guardada correctamente');
    } catch {
      setError('No se pudo guardar la configuración');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <PageHeader title="Configuración" subtitle="Parámetros generales" breadcrumb={[{ label: 'Panel', link: '/admin' }, { label: 'Configuración' }]} />
      {error && <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />}
      {success && <Alert message={success} variant="success" dismissible onDismiss={() => setSuccess('')} />}
      <form onSubmit={handleSubmit} className="row g-3">
        <div className="col-md-6">
          <label className="form-label">Nombre de la clínica</label>
          <input type="text" className="form-control" value={config.nombre_clinica} onChange={handleChange('nombre_clinica')} required />
        </div>
        <div className="col-md-6">
          <label className="form-label">Correo electrónico</label>
          <input type="email" className="form-control" value={config.email} onChange={handleChange('email')} />
        </div>
        <div className="col-md-6">
          <label className="form-label">Teléfono</label>
          <input type="text" className="form-control" value={config.telefono} onChange={handleChange('telefono')} />
        </div>
        <div className="col-md-6">
          <label className="form-label">Dirección</label>
          <input type="text" className="form-control" value={config.direccion} onChange={handleChange('direccion')} />
        </div>
        <div className="col-12 mt-4">
          <Button variant="primary" type="submit" loading={loading}>Guardar cambios</Button>
        </div>
      </form>
    </div>
  );
}
