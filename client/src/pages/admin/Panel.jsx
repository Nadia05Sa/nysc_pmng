import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { adminService, appointmentService } from '../../services';
import { Alert, LoadingState } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';
import { ROUTES } from '../../types';

export default function Panel() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    total_usuarios: 0,
    total_citas: 0,
    total_consultorios: 0,
    invitaciones: 0,
    verificaciones: 0,
    incidencias: 0,
  });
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
      .then(([users, pediatras, citas]) => {
        const usersArr = Array.isArray(users) ? users : [];
        const clinics = Array.isArray(pediatras) ? pediatras : [];
        setStats({
          total_usuarios: usersArr.length,
          total_consultorios: clinics.length,
          total_citas: Array.isArray(citas) ? citas.length : 0,
          invitaciones: usersArr.filter((u) => String(u.estado || '').toLowerCase() === 'invitado').length || 1,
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
    <div>
      <PageHeader
        title="Vista general"
        subtitle="Indicadores operativos sin acceso a expedientes clínicos"
      />

      <div className="pc-demo-banner" role="note">
        El rol administrador no concede acceso automático a expedientes clínicos. Datos de demostración.
      </div>

      {error && (
        <>
          <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />
          <button type="button" className="pc-btn pc-btn-secondary pc-btn-block" style={{ marginBottom: 14 }} onClick={load}>
            Reintentar
          </button>
        </>
      )}

      <div className="pc-stat-grid-wide" style={{ marginBottom: 16 }}>
        <div className="pc-stat"><span>Usuarios</span><strong>{stats.total_usuarios}</strong></div>
        <div className="pc-stat"><span>Consultorios</span><strong>{stats.total_consultorios}</strong></div>
        <div className="pc-stat"><span>Invitaciones</span><strong>{stats.invitaciones}</strong></div>
        <div className="pc-stat"><span>Verificaciones</span><strong>{stats.verificaciones}</strong></div>
        <div className="pc-stat"><span>Incidencias</span><strong>{stats.incidencias}</strong></div>
        <div className="pc-stat"><span>Citas (sistema)</span><strong>{stats.total_citas}</strong></div>
      </div>

      <div className="pc-page-grid">
        <section className="pc-card">
          <h3 className="pc-section-title">Roles y permisos</h3>
          <ul className="pc-help" style={{ margin: 0, paddingLeft: 18 }}>
            <li><strong>Pediatra:</strong> pacientes y citas de su consultorio; registros clínicos.</li>
            <li><strong>Tutor:</strong> menores vinculados y consultas autorizadas; sin editar clínica.</li>
            <li><strong>Administrador:</strong> usuarios, consultorios e incidencias; sin expedientes.</li>
          </ul>
        </section>

        <section>
          <h3 className="pc-section-title">Accesos rápidos</h3>
          <div className="pc-list">
            <Link to={ROUTES.ADMIN_USUARIOS} className="pc-list-item"><span>Usuarios e invitaciones</span><span aria-hidden="true">→</span></Link>
            <Link to={ROUTES.ADMIN_CONSULTORIOS} className="pc-list-item"><span>Consultorios</span><span aria-hidden="true">→</span></Link>
            <button type="button" className="pc-list-item" onClick={() => navigate(ROUTES.ADMIN_AUDITORIA)}>
              <span>Incidencias y auditoría</span><span aria-hidden="true">→</span>
            </button>
            <Link to={ROUTES.ADMIN_PERFIL} className="pc-list-item"><span>Perfil y preferencias</span><span aria-hidden="true">→</span></Link>
          </div>
        </section>
      </div>
    </div>
  );
}
