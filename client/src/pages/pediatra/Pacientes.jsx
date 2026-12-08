import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { minorService } from '../../services';
import { Alert, EmptyState, LoadingState } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';
import { CLINIC_NAME } from '../../components/layout/navConfig';
import { ROUTES } from '../../types';

export default function Pacientes() {
  const navigate = useNavigate();
  const [pacientes, setPacientes] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    setError('');
    minorService.listForPediatra()
      .then((data) => setPacientes(Array.isArray(data) ? data : []))
      .catch((err) => setError(err.message || 'No se pudieron cargar los pacientes'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return pacientes;
    return pacientes.filter((p) => String(p.nombre || '').toLowerCase().includes(q));
  }, [pacientes, query]);

  if (loading) return <LoadingState message="Cargando pacientes…" />;

  return (
    <div className="pc-stack">
      <PageHeader
        title="Pacientes"
        subtitle="Pacientes con acceso autorizado de tu consultorio"
        action={
          <button type="button" className="pc-btn pc-btn-primary" onClick={() => navigate(ROUTES.PEDIATRA_PACIENTE_NEW)}>
            + Registrar paciente
          </button>
        }
      />

      <div className="pc-form-grid">
        <div className="pc-field">
          <label htmlFor="paciente-search" className="pc-label">Buscar</label>
          <input
            id="paciente-search"
            className="pc-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Nombre del paciente"
          />
        </div>
        <div className="pc-field">
          <label className="pc-label" htmlFor="filtro-consultorio">Consultorio</label>
          <input id="filtro-consultorio" className="pc-input" value={CLINIC_NAME} readOnly />
        </div>
      </div>

      {error && (
        <>
          <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />
          <button type="button" className="pc-btn pc-btn-secondary" onClick={load}>Reintentar</button>
        </>
      )}

      {filtered.length === 0 ? (
        <EmptyState
          title={query ? 'Sin resultados' : 'Sin pacientes'}
          message={query ? 'Ningún paciente coincide con la búsqueda.' : 'Aún no hay pacientes autorizados.'}
          action={() => navigate(ROUTES.PEDIATRA_PACIENTE_NEW)}
          actionLabel="Registrar paciente"
        />
      ) : (
        <div className="pc-panel">
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Fecha de nacimiento</th>
                  <th>Sexo</th>
                  <th>Consultorio</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id}>
                    <td>{p.nombre}</td>
                    <td>{p.fechaNacimiento || '-'}</td>
                    <td>{p.genero || p.sexo || '-'}</td>
                    <td>{CLINIC_NAME}</td>
                    <td>
                      <div className="pc-actions-row">
                        <Link to={`/pediatra/pacientes/${p.id}`} className="pc-btn pc-btn-secondary pc-btn-compact">Expediente</Link>
                        <Link to={`/pediatra/pacientes/${p.id}/crecimiento`} className="pc-btn pc-btn-outline pc-btn-compact">Crecimiento</Link>
                        <Link to={`/pediatra/pacientes/${p.id}/vacunacion`} className="pc-btn pc-btn-outline pc-btn-compact">Vacunas</Link>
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
