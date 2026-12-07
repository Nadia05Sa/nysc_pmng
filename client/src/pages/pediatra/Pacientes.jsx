import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { minorService } from '../../services';
import { Alert, EmptyState, LoadingState } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';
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
    <div>
      <PageHeader
        title="Pacientes"
        subtitle="Pacientes con acceso autorizado de tu consultorio"
        action={
          <button
            type="button"
            className="pc-btn pc-btn-primary"
            style={{ minHeight: 44, padding: '8px 12px' }}
            onClick={() => navigate(ROUTES.PEDIATRA_CONSULTA_NEW)}
          >
            Consulta
          </button>
        }
      />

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

      {error && (
        <>
          <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />
          <button type="button" className="pc-btn pc-btn-secondary pc-btn-block" style={{ marginBottom: 14 }} onClick={load}>
            Reintentar
          </button>
        </>
      )}

      {filtered.length === 0 ? (
        <EmptyState
          title={query ? 'Sin resultados' : 'Sin pacientes'}
          message={query ? 'Ningún paciente coincide con la búsqueda.' : 'Aún no hay pacientes autorizados.'}
        />
      ) : (
        <div className="pc-cards-grid">
          {filtered.map((p) => (
            <div key={p.id} className="pc-card">
              <strong>{p.nombre}</strong>
              <div className="pc-help" style={{ marginTop: 6 }}>
                {p.fechaNacimiento || 'Sin fecha'} · {p.genero || p.sexo || 'Sexo no indicado'}
              </div>
              <div className="pc-actions-row" style={{ marginTop: 12 }}>
                <Link to={`/pediatra/pacientes/${p.id}`} className="pc-btn pc-btn-primary" style={{ flex: 1 }}>
                  Expediente
                </Link>
                <Link to={`/pediatra/pacientes/${p.id}/crecimiento`} className="pc-btn pc-btn-secondary" style={{ flex: 1 }}>
                  Crecimiento
                </Link>
              </div>
              <Link
                to={`/pediatra/pacientes/${p.id}/vacunacion`}
                className="pc-btn pc-btn-outline pc-btn-block"
                style={{ marginTop: 8 }}
              >
                Vacunas
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
