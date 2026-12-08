import { useState } from 'react';
import { Alert } from '../../components/common';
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
    setSuccess('');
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
    <div className="pc-stack">
      <PageHeader title="Configuración" subtitle="Parámetros generales del consultorio" />

      {error && <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />}
      {success && <Alert message={success} variant="success" dismissible onDismiss={() => setSuccess('')} />}

      <form className="pc-panel" onSubmit={handleSubmit} noValidate>
        <div className="pc-form-grid">
          <div className="pc-field">
            <label className="pc-label pc-required" htmlFor="cfg-nombre">Nombre de la clínica</label>
            <input
              id="cfg-nombre"
              type="text"
              className="pc-input"
              value={config.nombre_clinica}
              onChange={handleChange('nombre_clinica')}
              required
            />
          </div>
          <div className="pc-field">
            <label className="pc-label" htmlFor="cfg-email">Correo electrónico</label>
            <input
              id="cfg-email"
              type="email"
              className="pc-input"
              value={config.email}
              onChange={handleChange('email')}
            />
          </div>
          <div className="pc-field">
            <label className="pc-label" htmlFor="cfg-tel">Teléfono</label>
            <input
              id="cfg-tel"
              type="text"
              className="pc-input"
              value={config.telefono}
              onChange={handleChange('telefono')}
            />
          </div>
          <div className="pc-field">
            <label className="pc-label" htmlFor="cfg-dir">Dirección</label>
            <input
              id="cfg-dir"
              type="text"
              className="pc-input"
              value={config.direccion}
              onChange={handleChange('direccion')}
            />
          </div>
        </div>

        <div className="pc-sticky-actions">
          <button type="submit" className="pc-btn pc-btn-primary" disabled={loading}>
            {loading ? 'Guardando…' : 'Guardar cambios'}
          </button>
        </div>
      </form>
    </div>
  );
}
