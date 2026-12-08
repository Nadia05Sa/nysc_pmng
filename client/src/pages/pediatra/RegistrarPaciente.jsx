import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { minorService } from '../../services';
import { Alert } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';
import { CLINIC_NAME } from '../../components/layout/navConfig';
import { ROUTES } from '../../types';

export default function RegistrarPaciente() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nombre: '',
    apellidos: '',
    fechaNacimiento: '',
    genero: '',
    tutorNombre: '',
    parentesco: '',
    correo: '',
    telefono: '',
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
    if (!form.tutorNombre.trim()) next.tutorNombre = 'Indica el tutor autorizado.';
    if (form.correo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo)) next.correo = 'Correo no válido.';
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
        tutorNombre: form.tutorNombre,
        parentesco: form.parentesco,
        correo: form.correo,
        telefono: form.telefono,
        notas: form.notas,
        consultorio: CLINIC_NAME,
      });
      setSuccess('Paciente registrado. El tutor solo podrá consultar tras confirmar su autorización.');
    } catch (err) {
      setError(err.message || 'No se pudo registrar el paciente');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pc-stack">
      <PageHeader title="Registrar paciente" subtitle="Datos del menor y tutor autorizado" />

      <div className="pc-alert pc-alert-info" role="status">
        <span className="pc-alert__icon" aria-hidden="true">ℹ</span>
        <div className="pc-alert__body">
          <strong className="pc-alert__title">Autorización del tutor</strong>
          <div className="pc-alert__message">
            El tutor solo podrá consultar al menor después de confirmar su autorización.
          </div>
        </div>
      </div>

      {error && <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />}
      {success && <Alert message={success} variant="success" dismissible onDismiss={() => setSuccess('')} />}

      <form className="pc-panel" onSubmit={handleSubmit} noValidate>
        <div className="pc-form-grid">
          <div className="pc-field">
            <label className="pc-label pc-required" htmlFor="p-nombre">Nombre</label>
            <input id="p-nombre" className="pc-input" value={form.nombre} onChange={setValue('nombre')} />
            {fieldErrors.nombre && <div className="pc-field-error" role="alert">{fieldErrors.nombre}</div>}
          </div>
          <div className="pc-field">
            <label className="pc-label pc-required" htmlFor="p-apellidos">Apellidos</label>
            <input id="p-apellidos" className="pc-input" value={form.apellidos} onChange={setValue('apellidos')} />
            {fieldErrors.apellidos && <div className="pc-field-error" role="alert">{fieldErrors.apellidos}</div>}
          </div>
          <div className="pc-field">
            <label className="pc-label pc-required" htmlFor="p-fecha">Fecha de nacimiento</label>
            <input id="p-fecha" type="date" className="pc-input" value={form.fechaNacimiento} onChange={setValue('fechaNacimiento')} />
            {fieldErrors.fechaNacimiento && <div className="pc-field-error" role="alert">{fieldErrors.fechaNacimiento}</div>}
          </div>
          <div className="pc-field">
            <label className="pc-label pc-required" htmlFor="p-sexo">Sexo registrado</label>
            <select id="p-sexo" className="pc-select" value={form.genero} onChange={setValue('genero')}>
              <option value="">Seleccionar</option>
              <option value="M">Masculino</option>
              <option value="F">Femenino</option>
              <option value="O">Otro / no especificado</option>
            </select>
            {fieldErrors.genero && <div className="pc-field-error" role="alert">{fieldErrors.genero}</div>}
          </div>
          <div className="pc-field">
            <label className="pc-label pc-required" htmlFor="p-tutor">Tutor autorizado</label>
            <input id="p-tutor" className="pc-input" value={form.tutorNombre} onChange={setValue('tutorNombre')} />
            {fieldErrors.tutorNombre && <div className="pc-field-error" role="alert">{fieldErrors.tutorNombre}</div>}
          </div>
          <div className="pc-field">
            <label className="pc-label" htmlFor="p-parentesco">Parentesco</label>
            <input id="p-parentesco" className="pc-input" value={form.parentesco} onChange={setValue('parentesco')} />
          </div>
          <div className="pc-field">
            <label className="pc-label" htmlFor="p-correo">Correo</label>
            <input id="p-correo" type="email" className="pc-input" value={form.correo} onChange={setValue('correo')} />
            {fieldErrors.correo && <div className="pc-field-error" role="alert">{fieldErrors.correo}</div>}
          </div>
          <div className="pc-field">
            <label className="pc-label" htmlFor="p-tel">Teléfono</label>
            <input id="p-tel" className="pc-input" value={form.telefono} onChange={setValue('telefono')} />
          </div>
          <div className="pc-field pc-field-span">
            <label className="pc-label" htmlFor="p-consultorio">Consultorio asignado</label>
            <input id="p-consultorio" className="pc-input" value={CLINIC_NAME} readOnly />
            <p className="pc-help">Dato de lectura según tu consultorio autorizado.</p>
          </div>
          <div className="pc-field pc-field-span">
            <label className="pc-label" htmlFor="p-notas">Notas administrativas</label>
            <textarea id="p-notas" className="pc-textarea" value={form.notas} onChange={setValue('notas')} />
          </div>
        </div>

        <div className="pc-sticky-actions">
          <div className="pc-actions-row">
            <button type="submit" className="pc-btn pc-btn-primary" disabled={loading}>
              {loading ? 'Guardando…' : 'Guardar paciente'}
            </button>
            <button type="button" className="pc-btn pc-btn-outline" onClick={() => navigate(ROUTES.PEDIATRA_PACIENTES)}>
              Cancelar
            </button>
          </div>
          {success && (
            <div className="pc-actions-row">
              <button type="button" className="pc-btn pc-btn-secondary" onClick={() => navigate(ROUTES.PEDIATRA_PACIENTES)}>
                Volver al listado
              </button>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
