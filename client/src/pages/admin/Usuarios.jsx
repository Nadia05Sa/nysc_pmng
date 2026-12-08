import { useEffect, useMemo, useState } from 'react';
import { adminService } from '../../services';
import { Alert, EmptyState, LoadingState, StatusBadge } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';
import { CLINIC_NAME } from '../../components/layout/navConfig';

const emptyForm = {
  nombre: '',
  correo: '',
  rol: 'TUTOR',
  consultorio: CLINIC_NAME,
  estado: 'PENDIENTE',
};

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const load = () => {
    setLoading(true);
    setError('');
    adminService
      .users()
      .then((data) => setUsuarios(Array.isArray(data) ? data : []))
      .catch((err) => setError(err.message || 'No se pudieron cargar los usuarios'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return usuarios;
    return usuarios.filter((u) =>
      `${u.nombre || ''} ${u.correo || ''} ${u.rol || ''}`.toLowerCase().includes(q),
    );
  }, [usuarios, query]);

  const resetForm = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const startEdit = (user) => {
    setEditingId(user.id);
    setForm({
      nombre: user.nombre || '',
      correo: user.correo || '',
      rol: user.rol || 'TUTOR',
      consultorio: user.consultorio || CLINIC_NAME,
      estado: user.estado || 'ACTIVA',
    });
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      const payload = {
        nombre: form.nombre.trim(),
        correo: form.correo.trim(),
        rol: form.rol,
        estado: form.estado,
        consultorio: form.consultorio,
      };

      if (editingId) {
        await adminService.updateUser(editingId, payload);
        setSuccess('Usuario actualizado.');
      } else {
        await adminService.createUser({ ...payload, invitacion: true });
        setSuccess('Invitación enviada para que la persona configure su contraseña. No se comparten contraseñas temporales.');
      }
      resetForm();
      load();
    } catch (err) {
      setError(err.message || 'No se pudo guardar el usuario');
    } finally {
      setSaving(false);
    }
  };

  const onDeactivate = async (id) => {
    if (!window.confirm('¿Desactivar esta cuenta? Esta acción requiere confirmación.')) return;
    setError('');
    setSuccess('');
    try {
      await adminService.deleteUser(id);
      setSuccess('Cuenta desactivada.');
      if (editingId === id) resetForm();
      load();
    } catch (err) {
      setError(err.message || 'No se pudo desactivar el usuario');
    }
  };

  if (loading) return <LoadingState message="Cargando usuarios…" />;

  return (
    <div className="pc-stack">
      <PageHeader title="Usuarios" subtitle="Invitaciones, roles y desactivación con confirmación" />

      <div className="pc-demo-banner" role="note">
        Para crear cuentas se envía una invitación para configurar la contraseña. El administrador no obtiene acceso clínico.
      </div>

      {error && <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />}
      {success && <Alert message={success} variant="success" dismissible onDismiss={() => setSuccess('')} />}

      <form className="pc-panel" onSubmit={onSubmit}>
        <h3 className="pc-section-title">{editingId ? 'Editar usuario' : 'Crear por invitación'}</h3>
        <div className="pc-form-grid">
          <div className="pc-field">
            <label className="pc-label pc-required" htmlFor="usr-nombre">Nombre</label>
            <input
              id="usr-nombre"
              className="pc-input"
              value={form.nombre}
              onChange={(e) => setForm((prev) => ({ ...prev, nombre: e.target.value }))}
              required
            />
          </div>
          <div className="pc-field">
            <label className="pc-label pc-required" htmlFor="usr-correo">Correo</label>
            <input
              id="usr-correo"
              type="email"
              className="pc-input"
              value={form.correo}
              onChange={(e) => setForm((prev) => ({ ...prev, correo: e.target.value }))}
              required
            />
          </div>
          <div className="pc-field">
            <label className="pc-label pc-required" htmlFor="usr-rol">Rol</label>
            <select
              id="usr-rol"
              className="pc-select"
              value={form.rol}
              onChange={(e) => setForm((prev) => ({ ...prev, rol: e.target.value }))}
            >
              <option value="TUTOR">Tutor</option>
              <option value="PEDIATRA">Pediatra</option>
              <option value="ADMINISTRADOR">Administrador</option>
            </select>
          </div>
          <div className="pc-field">
            <label className="pc-label" htmlFor="usr-consultorio">Consultorio</label>
            <input
              id="usr-consultorio"
              className="pc-input"
              value={form.consultorio}
              onChange={(e) => setForm((prev) => ({ ...prev, consultorio: e.target.value }))}
            />
          </div>
          <div className="pc-field">
            <label className="pc-label" htmlFor="usr-estado">Estado</label>
            <select
              id="usr-estado"
              className="pc-select"
              value={form.estado}
              onChange={(e) => setForm((prev) => ({ ...prev, estado: e.target.value }))}
            >
              <option value="PENDIENTE">Pendiente / invitación</option>
              <option value="ACTIVA">Activa</option>
              <option value="SUSPENDIDA">Suspendida</option>
              <option value="DESACTIVADA">Desactivada</option>
            </select>
          </div>
        </div>
        <div className="pc-actions-row">
          <button type="submit" className="pc-btn pc-btn-primary" disabled={saving}>
            {saving ? 'Guardando…' : editingId ? 'Actualizar' : 'Enviar invitación'}
          </button>
          {editingId && (
            <button type="button" className="pc-btn pc-btn-outline" onClick={resetForm}>
              Cancelar
            </button>
          )}
        </div>
      </form>

      <div className="pc-field pc-filter-field">
        <label className="pc-label" htmlFor="usr-search">Buscar</label>
        <input
          id="usr-search"
          className="pc-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Nombre, correo o rol"
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title={query ? 'Sin resultados' : 'No hay usuarios'}
          message={query ? 'Ningún usuario coincide con la búsqueda.' : 'Crea el primero con una invitación.'}
        />
      ) : (
        <div className="pc-panel">
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Correo</th>
                  <th>Rol</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((u) => (
                  <tr key={u.id}>
                    <td>{u.nombre}</td>
                    <td>{u.correo}</td>
                    <td>{u.rol}</td>
                    <td><StatusBadge status={u.estado || 'ACTIVA'} /></td>
                    <td>
                      <div className="pc-actions-row">
                        <button type="button" className="pc-btn pc-btn-secondary pc-btn-compact" onClick={() => startEdit(u)}>
                          Editar
                        </button>
                        <button
                          type="button"
                          className="pc-btn pc-btn-danger pc-btn-compact"
                          onClick={() => onDeactivate(u.id)}
                          disabled={u.estado === 'DESACTIVADA'}
                        >
                          Desactivar
                        </button>
                      </div>
                    </td>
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
