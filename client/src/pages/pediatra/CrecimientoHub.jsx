import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { minorService } from '../../services';
import { Alert, EmptyState, LoadingState } from '../../components/common';
import PageHeader from '../../components/layout/PageHeader';
import { ROUTES } from '../../types';

export default function CrecimientoHub() {
  const navigate = useNavigate();
  const [pacientes, setPacientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    minorService.listForPediatra()
      .then((data) => setPacientes(Array.isArray(data) ? data : []))
      .catch((err) => setError(err.message || 'No se pudo cargar el listado'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingState message="Cargando crecimiento…" />;

  return (
    <div className="pc-stack">
      <PageHeader
        title="Crecimiento"
        subtitle="Historial de peso y talla por fecha. Solo mediciones registradas, sin percentiles ni interpretación automática."
      />

      <div className="pc-demo-banner" role="note">
        La plataforma muestra registros y no sustituye la valoración profesional.
      </div>

      {error && <Alert message={error} variant="danger" dismissible onDismiss={() => setError('')} />}

      {pacientes.length === 0 ? (
        <EmptyState
          title="Sin pacientes"
          message="Selecciona un paciente autorizado para consultar o agregar mediciones."
          action={() => navigate(ROUTES.PEDIATRA_PACIENTES)}
          actionLabel="Ir a pacientes"
        />
      ) : (
        <div className="pc-table-wrap pc-panel">
          <table className="pc-table">
            <thead>
              <tr>
                <th>Paciente</th>
                <th>Detalle</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {pacientes.map((p) => (
                <tr key={p.id}>
                  <td>{p.nombre}</td>
                  <td className="pc-meta">{p.fechaNacimiento || 'Sin fecha'}</td>
                  <td>
                    <Link to={`/pediatra/pacientes/${p.id}/crecimiento`}>Ver crecimiento →</Link>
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
