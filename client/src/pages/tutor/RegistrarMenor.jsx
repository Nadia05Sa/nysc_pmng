import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { minorService } from '../../services';
import { Alert } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';
import { ROUTES } from '../../types';

export default function RegistrarMenor() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nombre: '',
    apellidos: '',
    fechaNacimiento: '',
    genero: '',
    parentesco: '',
    correoTutor: '',
    telefonoTutor: '',
    notas: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const setValue = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setFieldErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!form.nombre.trim()) next.nombre = 'El nombre es obligatorio.';
    if (!form.apellidos.trim()) next.apellidos = 'Los apellidos son obligatorios.';
    if (!form.fechaNacimiento) next.fechaNacimiento = 'La fecha de nacimiento es obligatoria.';
    if (!form.genero) next.genero = 'Selecciona el sexo registrado.';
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
      await minorService.create({
        nombre: `${form.nombre.trim()} ${form.apellidos.trim()}`.trim(),
        fechaNacimiento: form.fechaNacimiento,
        genero: form.genero,
        parentesco: form.parentesco || undefined,
        notas: form.notas || undefined,
      });
      setSuccess('Menor registrado. Puedes ver el detalle o volver al listado.');
    } catch (err) {
      setError(err.message || 'No se pudo registrar el menor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pc-stack">
      <PageHeader title="Registrar menor" subtitle="Completa los datos del menor vinculado" />
      {error && <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />}
      {success && <Alert message={success} variant="success" dismissible onDismiss={() => setSuccess('')} />}

      <form className="pc-panel" onSubmit={handleSubmit} noValidate>
        <div className="pc-form-grid">
          <div className="pc-field">
            <label className="pc-label pc-required" htmlFor="nombre">Nombre</label>
            <input id="nombre" className="pc-input" value={form.nombre} onChange={setValue('nombre')} />
            {fieldErrors.nombre && <div className="pc-field-error" role="alert">{fieldErrors.nombre}</div>}
          </div>
          <div className="pc-field">
            <label className="pc-label pc-required" htmlFor="apellidos">Apellidos</label>
            <input id="apellidos" className="pc-input" value={form.apellidos} onChange={setValue('apellidos')} />
            {fieldErrors.apellidos && <div className="pc-field-error" role="alert">{fieldErrors.apellidos}</div>}
          </div>
          <div className="pc-field">
            <label className="pc-label pc-required" htmlFor="fecha">Fecha de nacimiento</label>
            <input id="fecha" type="date" className="pc-input" value={form.fechaNacimiento} onChange={setValue('fechaNacimiento')} />
            {fieldErrors.fechaNacimiento && <div className="pc-field-error" role="alert">{fieldErrors.fechaNacimiento}</div>}
          </div>
          <div className="pc-field">
            <label className="pc-label pc-required" htmlFor="genero">Sexo registrado</label>
            <select id="genero" className="pc-select" value={form.genero} onChange={setValue('genero')}>
              <option value="">Seleccionar</option>
              <option value="M">Masculino</option>
              <option value="F">Femenino</option>
              <option value="O">Otro / no especificado</option>
            </select>
            {fieldErrors.genero && <div className="pc-field-error" role="alert">{fieldErrors.genero}</div>}
          </div>
          <div className="pc-field">
            <label className="pc-label" htmlFor="parentesco">Parentesco</label>
            <input id="parentesco" className="pc-input" value={form.parentesco} onChange={setValue('parentesco')} placeholder="Madre, padre, tutor…" />
          </div>
          <div className="pc-field">
            <label className="pc-label" htmlFor="telefono">Teléfono de contacto</label>
            <input id="telefono" className="pc-input" value={form.telefonoTutor} onChange={setValue('telefonoTutor')} />
          </div>
          <div className="pc-field pc-field-span">
            <label className="pc-label" htmlFor="correo">Correo de contacto</label>
            <input id="correo" type="email" className="pc-input" value={form.correoTutor} onChange={setValue('correoTutor')} />
          </div>
          <div className="pc-field pc-field-span">
            <label className="pc-label" htmlFor="notas">Notas administrativas</label>
            <textarea id="notas" className="pc-textarea" value={form.notas} onChange={setValue('notas')} />
          </div>
        </div>

        <div className="pc-sticky-actions">
          <div className="pc-actions-row">
            <button type="submit" className="pc-btn pc-btn-primary" disabled={loading}>
              {loading ? 'Guardando…' : 'Guardar menor'}
            </button>
            <button type="button" className="pc-btn pc-btn-outline" onClick={() => navigate(ROUTES.TUTOR_MINORES)} disabled={loading}>
              Cancelar
            </button>
          </div>
          {success && (
            <div className="pc-actions-row">
              <button type="button" className="pc-btn pc-btn-secondary" onClick={() => navigate(ROUTES.TUTOR_MINORES)}>
                Volver al listado
              </button>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
