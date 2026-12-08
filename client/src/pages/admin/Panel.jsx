import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { adminService, appointmentService } from '../../services';
import { Alert, LoadingState } from '../../components/common';
import { ROUTES } from '../../types';

export default function Panel() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    total_usuarios: 0,
    total_citas: 0,
    total_consultorios: 0,
    invitaciones: 0,
    pediatras: 0,
    tutores: 0,
    verificaciones: 0,
    incidencias: 0,
  });
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    setError('');
    Promise.all([
      adminService.users().catch(() => []),
      adminService.pediatras().catch(() => []),
      appointmentService.list().catch(() => []),
    ])
      .then(([usersData, pediatras, citas]) => {
        const usersArr = Array.isArray(usersData) ? usersData : [];
        const clinics = Array.isArray(pediatras) ? pediatras : [];
        setUsers(usersArr.slice(0, 5));
        setStats({
          total_usuarios: usersArr.length,
          total_consultorios: clinics.length,
          total_citas: Array.isArray(citas) ? citas.length : 0,
          invitaciones: usersArr.filter((u) => String(u.estado || '').toLowerCase() === 'invitado').length,
          pediatras: usersArr.filter((u) => String(u.rol || u.role || '').toUpperCase() === 'PEDIATRA').length || clinics.length,
          tutores: usersArr.filter((u) => String(u.rol || u.role || '').toUpperCase() === 'TUTOR').length,
          verificaciones: 1,
          incidencias: 0,
        });
      })
      .catch((err) => setError(err.message || 'No se pudieron cargar los indicadores'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) return <LoadingState message="Cargando vista general…" />;

  return (
    <div className="pc-stack">
      <div className="pc-context-row">
        <span className="pc-badge">Demostración</span>
      </div>

      <div className="pc-hero">
        <h2 className="pc-title-display">Vista general</h2>
        <p className="pc-subtitle">
          Indicadores operativos sin acceso a expedientes clínicos
        </p>
      </div>

      <div className="pc-demo-banner" role="note">
        El rol administrador no concede acceso automático a expedientes clínicos.
      </div>

      {error && (
        <>
          <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />
          <button type="button" className="pc-btn pc-btn-secondary" onClick={load}>Reintentar</button>
        </>
      )}

      <div className="pc-stat-grid-wide">
        <div className="pc-stat"><div><span>Usuarios</span><div className="pc-help">Total registrados</div></div><strong>{stats.total_usuarios}</strong></div>
        <div className="pc-stat"><div><span>Consultorios</span><div className="pc-help">Activos / registrados</div></div><strong>{stats.total_consultorios}</strong></div>
        <div className="pc-stat"><div><span>Invitaciones</span><div className="pc-help">Pendientes</div></div><strong>{stats.invitaciones}</strong></div>
        <div className="pc-stat"><div><span>Pediatras</span><div className="pc-help">Registrados</div></div><strong>{stats.pediatras}</strong></div>
        <div className="pc-stat"><div><span>Tutores</span><div className="pc-help">Registrados</div></div><strong>{stats.tutores}</strong></div>
        <div className="pc-stat"><div><span>Verificaciones</span><div className="pc-help">Pendientes</div></div><strong>{stats.verificaciones}</strong></div>
        <div className="pc-stat"><div><span>Incidencias</span><div className="pc-help">Abiertas</div></div><strong>{stats.incidencias}</strong></div>
        <div className="pc-stat"><div><span>Citas</span><div className="pc-help">En el sistema</div></div><strong>{stats.total_citas}</strong></div>
      </div>

      <div className="pc-page-grid">
        <section className="pc-panel">
          <h3 className="pc-section-title">Roles y permisos</h3>
          <ul className="pc-bullets">
            <li><strong>Pediatra:</strong> pacientes y citas de su consultorio; registros clínicos.</li>
            <li><strong>Tutor:</strong> menores vinculados y consultas autorizadas; sin editar clínica.</li>
            <li><strong>Administrador:</strong> usuarios, consultorios e incidencias; sin expedientes.</li>
          </ul>
        </section>

        <section className="pc-panel">
          <h3 className="pc-section-title">Usuarios recientes</h3>
          {users.length === 0 ? (
            <p className="pc-help">Sin usuarios para mostrar.</p>
          ) : (
            <div className="pc-table-wrap">
              <table className="pc-table">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Correo</th>
                    <th>Rol</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id || u.correo}>
                      <td>{u.nombre || '-'}</td>
                      <td>{u.correo || '-'}</td>
                      <td>{u.rol || u.role || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      <div className="pc-quick-grid">
        <Link to={ROUTES.ADMIN_USUARIOS} className="pc-btn pc-btn-primary">Usuarios e invitaciones</Link>
        <Link to={ROUTES.ADMIN_CONSULTORIOS} className="pc-btn pc-btn-secondary">Consultorios</Link>
        <button type="button" className="pc-btn pc-btn-secondary" onClick={() => navigate(ROUTES.ADMIN_VERIFICACIONES)}>
          Verificaciones
        </button>
        <button type="button" className="pc-btn pc-btn-outline" onClick={() => navigate(ROUTES.ADMIN_INCIDENCIAS)}>
          Incidencias
        </button>
      </div>
    </div>
  );
}
