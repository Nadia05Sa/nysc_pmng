import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { minorService } from '../../services';
import { Alert, EmptyState, LoadingState } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';
import { ROUTES } from '../../types';

export default function Vacunas() {
  const navigate = useNavigate();
  const [pacientes, setPacientes] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    minorService.listForPediatra()
      .then((data) => setPacientes(Array.isArray(data) ? data : []))
      .catch((err) => setError(err.message || 'No se pudo cargar el listado de vacunas'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return pacientes;
    return pacientes.filter((p) => String(p.nombre || '').toLowerCase().includes(q));
  }, [pacientes, query]);

  if (loading) return <LoadingState message="Cargando vacunas…" />;

  return (
    <div className="pc-stack">
      <PageHeader
        title="Vacunas"
        subtitle="Selecciona un paciente autorizado para ver o registrar aplicaciones"
      />

      <div className="pc-demo-banner" role="note">
        Solo se muestran pacientes de tu consultorio. Valida campos obligatorios al registrar una aplicación.
      </div>

      <div className="pc-field pc-filter-field">
        <label htmlFor="vacunas-search" className="pc-label">Buscar paciente</label>
        <input
          id="vacunas-search"
          className="pc-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Nombre del paciente"
        />
      </div>

      {error && <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />}

      {filtered.length === 0 ? (
        <EmptyState
          title={query ? 'Sin resultados' : 'Sin pacientes'}
          message={query ? 'Ningún paciente coincide con la búsqueda.' : 'Aún no hay pacientes autorizados.'}
          action={() => navigate(ROUTES.PEDIATRA_PACIENTES)}
          actionLabel="Ir a pacientes"
        />
      ) : (
        <div className="pc-panel">
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead>
                <tr>
                  <th>Paciente</th>
                  <th>Fecha de nacimiento</th>
                  <th>Sexo</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id}>
                    <td>{p.nombre}</td>
                    <td>{p.fechaNacimiento || '-'}</td>
                    <td>{p.genero || p.sexo || '-'}</td>
                    <td>
                      <Link to={`/pediatra/pacientes/${p.id}/vacunacion`}>Registrar / ver vacunas →</Link>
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
