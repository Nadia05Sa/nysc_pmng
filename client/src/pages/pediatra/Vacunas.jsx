import { useEffect, useState } from 'react';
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

  if (loading) return <LoadingState message="Cargando vacunas…" />;

  const filtered = pacientes.filter((p) => {
    const name = String(p.nombre || '').toLowerCase();
    return name.includes(query.trim().toLowerCase());
  });

  return (
    <div>
      <PageHeader
        title="Vacunas"
        subtitle="Selecciona un paciente autorizado para ver o registrar aplicaciones"
      />

      <div className="pc-demo-banner" role="note">
        Solo se muestran pacientes de tu consultorio. Valida campos obligatorios al registrar una aplicación.
      </div>

      {error && <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />}

      <div className="pc-field">
        <label htmlFor="vacunas-search" className="pc-label">Buscar paciente</label>
        <input
          id="vacunas-search"
          className="pc-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Nombre del paciente"
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title={query ? 'Sin resultados' : 'Sin pacientes'}
          message={query ? 'Ningún paciente coincide con la búsqueda.' : 'Aún no hay pacientes autorizados.'}
          action={() => navigate(ROUTES.PEDIATRA_PACIENTES)}
          actionLabel="Ir a pacientes"
        />
      ) : (
        <div className="pc-list">
          {filtered.map((p) => (
            <Link key={p.id} to={`/pediatra/pacientes/${p.id}/vacunacion`} className="pc-list-item">
              <div>
                <strong>{p.nombre}</strong>
                <div className="pc-help">{p.fechaNacimiento || 'Sin fecha de nacimiento'}</div>
              </div>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
