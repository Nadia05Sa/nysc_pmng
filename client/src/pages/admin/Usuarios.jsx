import { useState, useEffect } from 'react';
import { adminService } from '../../services';
import { LoadingState, EmptyState, Alert, StatusBadge } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';

const emptyForm = {
  nombre: '',
  correo: '',
  password: '',
  rol: 'TUTOR',
  estado: 'ACTIVA',
};

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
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

  const resetForm = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const startEdit = (user) => {
    setEditingId(user.id);
    setForm({
      nombre: user.nombre || '',
      correo: user.correo || '',
      password: '',
      rol: user.rol || 'TUTOR',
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
      };
      if (form.password) payload.password = form.password;

      if (editingId) {
        await adminService.updateUser(editingId, payload);
        setSuccess('Usuario actualizado');
      } else {
        if (!form.password) {
          setError('La contraseña es obligatoria al crear un usuario');
          setSaving(false);
          return;
        }
        payload.password = form.password;
        await adminService.createUser(payload);
        setSuccess('Usuario creado');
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
    if (!window.confirm('¿Desactivar este usuario?')) return;
    setError('');
    setSuccess('');
    try {
      await adminService.deleteUser(id);
      setSuccess('Usuario desactivado');
      if (editingId === id) resetForm();
      load();
    } catch (err) {
      setError(err.message || 'No se pudo desactivar el usuario');
    }
  };

  if (loading) return <LoadingState />;

  return (
    <div className="container py-4">
      <PageHeader
        title="Usuarios"
        subtitle="CRUD de cuentas del sistema"
        breadcrumb={[{ label: 'Panel', link: '/admin' }, { label: 'Usuarios' }]}
      />

      {error && <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />}
      {success && <Alert message={success} variant="success" dismissible onDismiss={() => setSuccess('')} />}

      <form className="pc-card" style={{ marginBottom: 16 }} onSubmit={onSubmit}>
        <h3 className="pc-section-title">{editingId ? 'Editar usuario' : 'Nuevo usuario'}</h3>
        <div className="row g-3">
          <div className="col-md-3">
            <label className="form-label" htmlFor="usr-nombre">Nombre</label>
            <input
              id="usr-nombre"
              className="form-control"
              value={form.nombre}
              onChange={(e) => setForm((prev) => ({ ...prev, nombre: e.target.value }))}
              required
            />
          </div>
          <div className="col-md-3">
            <label className="form-label" htmlFor="usr-correo">Correo</label>
            <input
              id="usr-correo"
              type="email"
              className="form-control"
              value={form.correo}
              onChange={(e) => setForm((prev) => ({ ...prev, correo: e.target.value }))}
              required
            />
          </div>
          <div className="col-md-2">
            <label className="form-label" htmlFor="usr-password">
              Contraseña {editingId ? '(opcional)' : ''}
            </label>
            <input
              id="usr-password"
              type="password"
              className="form-control"
              value={form.password}
              onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
              minLength={editingId ? undefined : 8}
              required={!editingId}
            />
          </div>
          <div className="col-md-2">
            <label className="form-label" htmlFor="usr-rol">Rol</label>
            <select
              id="usr-rol"
              className="form-select"
              value={form.rol}
              onChange={(e) => setForm((prev) => ({ ...prev, rol: e.target.value }))}
            >
              <option value="TUTOR">Tutor</option>
              <option value="PEDIATRA">Pediatra</option>
              <option value="ADMINISTRADOR">Administrador</option>
            </select>
          </div>
          <div className="col-md-2">
            <label className="form-label" htmlFor="usr-estado">Estado</label>
            <select
              id="usr-estado"
              className="form-select"
              value={form.estado}
              onChange={(e) => setForm((prev) => ({ ...prev, estado: e.target.value }))}
            >
              <option value="ACTIVA">Activa</option>
              <option value="PENDIENTE">Pendiente</option>
              <option value="SUSPENDIDA">Suspendida</option>
              <option value="DESACTIVADA">Desactivada</option>
            </select>
          </div>
        </div>
        <div className="d-flex gap-2 mt-3">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Guardando…' : editingId ? 'Actualizar' : 'Crear'}
          </button>
          {editingId && (
            <button type="button" className="btn btn-outline-secondary" onClick={resetForm}>
              Cancelar
            </button>
          )}
        </div>
      </form>

      {usuarios.length === 0 ? (
        <EmptyState title="No hay usuarios" message="Crea el primer usuario con el formulario de arriba." />
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover">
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
              {usuarios.map((u) => (
                <tr key={u.id}>
                  <td>{u.nombre}</td>
                  <td>{u.correo}</td>
                  <td>{u.rol}</td>
                  <td>
                    <StatusBadge status={u.estado || 'ACTIVA'} />
                  </td>
                  <td className="d-flex gap-2">
                    <button type="button" className="btn btn-outline-primary btn-sm" onClick={() => startEdit(u)}>
                      Editar
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => onDeactivate(u.id)}
                      disabled={u.estado === 'DESACTIVADA'}
                    >
                      Desactivar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
