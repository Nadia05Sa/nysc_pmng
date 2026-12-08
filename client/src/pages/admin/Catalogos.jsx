import { useState, useEffect } from 'react';
import { adminService } from '../../services';
import { LoadingState, EmptyState, Alert } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';

const emptyForm = { nombre: '', valor: '', activo: true };

export default function Catalogos() {
  const [catalogos, setCatalogos] = useState([]);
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
      .catalogos()
      .then((data) => {
        setCatalogos(Array.isArray(data) ? data : data?.data || []);
      })
      .catch((err) => setError(err.message || 'No se pudieron cargar los catálogos'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setForm({
      nombre: item.nombre || '',
      valor: item.valor || '',
      activo: item.activo !== false,
    });
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      if (editingId) {
        await adminService.updateCatalogo(editingId, form);
        setSuccess('Catálogo actualizado');
      } else {
        await adminService.createCatalogo(form);
        setSuccess('Catálogo creado');
      }
      resetForm();
      load();
    } catch (err) {
      setError(err.message || 'No se pudo guardar el catálogo');
    } finally {
      setSaving(false);
    }
  };

  const onDelete = async (id) => {
    if (!window.confirm('¿Eliminar este catálogo?')) return;
    setError('');
    setSuccess('');
    try {
      await adminService.deleteCatalogo(id);
      setSuccess('Catálogo eliminado');
      if (editingId === id) resetForm();
      load();
    } catch (err) {
      setError(err.message || 'No se pudo eliminar el catálogo');
    }
  };

  if (loading) return <LoadingState message="Cargando catálogos…" />;

  return (
    <div className="pc-stack">
      <PageHeader
        title="Catálogos"
        subtitle="CRUD de catálogos principales para alimentar la app"
      />

      {error && <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />}
      {success && <Alert message={success} variant="success" dismissible onDismiss={() => setSuccess('')} />}

      <form className="pc-panel" onSubmit={onSubmit}>
        <h3 className="pc-section-title">{editingId ? 'Editar catálogo' : 'Nuevo catálogo'}</h3>
        <div className="pc-form-grid">
          <div className="pc-field">
            <label className="pc-label pc-required" htmlFor="cat-nombre">Nombre</label>
            <input
              id="cat-nombre"
              className="pc-input"
              value={form.nombre}
              onChange={(e) => setForm((prev) => ({ ...prev, nombre: e.target.value }))}
              required
              maxLength={80}
            />
          </div>
          <div className="pc-field">
            <label className="pc-label pc-required" htmlFor="cat-valor">Valor</label>
            <input
              id="cat-valor"
              className="pc-input"
              value={form.valor}
              onChange={(e) => setForm((prev) => ({ ...prev, valor: e.target.value }))}
              required
              maxLength={120}
            />
          </div>
          <div className="pc-field">
            <label className="pc-check" htmlFor="cat-activo">
              <input
                id="cat-activo"
                type="checkbox"
                checked={form.activo}
                onChange={(e) => setForm((prev) => ({ ...prev, activo: e.target.checked }))}
              />
              Activo
            </label>
          </div>
        </div>
        <div className="pc-sticky-actions">
          <div className="pc-actions-row">
            <button type="submit" className="pc-btn pc-btn-primary" disabled={saving}>
              {saving ? 'Guardando…' : editingId ? 'Actualizar' : 'Crear'}
            </button>
            {editingId && (
              <button type="button" className="pc-btn pc-btn-outline" onClick={resetForm}>
                Cancelar
              </button>
            )}
          </div>
        </div>
      </form>

      {catalogos.length === 0 ? (
        <EmptyState title="Sin catálogos" message="Crea el primer catálogo con el formulario de arriba." />
      ) : (
        <div className="pc-panel">
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead>
                <tr>
                  <th>Catálogo</th>
                  <th>Valor</th>
                  <th>Activo</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {catalogos.map((c) => (
                  <tr key={c.id}>
                    <td>{c.nombre || c.tipo || '—'}</td>
                    <td>{c.valor || '—'}</td>
                    <td>
                      <span className={`pc-badge ${c.activo ? 'pc-badge-success' : ''}`}>
                        {c.activo ? 'Sí' : 'No'}
                      </span>
                    </td>
                    <td>
                      <div className="pc-actions-row">
                        <button type="button" className="pc-btn pc-btn-secondary pc-btn-compact" onClick={() => startEdit(c)}>
                          Editar
                        </button>
                        <button type="button" className="pc-btn pc-btn-danger pc-btn-compact" onClick={() => onDelete(c.id)}>
                          Eliminar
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
