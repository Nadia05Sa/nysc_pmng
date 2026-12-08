import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/layout/PageHeader';
import { ROUTES } from '../../types';

export default function Consultas() {
  const navigate = useNavigate();

  return (
    <div className="pc-stack">
      <PageHeader
        title="Consultas"
        subtitle="Historial, detalle y registro. Las mediciones de un borrador no entran al historial hasta guardar."
        action={
          <button
            type="button"
            className="pc-btn pc-btn-primary"
            onClick={() => navigate(ROUTES.PEDIATRA_CONSULTA_NEW)}
          >
            + Registrar consulta
          </button>
        }
      />

      <div className="pc-panel">
        <h3 className="pc-section-title">Datos principales</h3>
        <ul className="pc-help" style={{ margin: 0, paddingLeft: 18, lineHeight: 1.8 }}>
          <li>Paciente, fecha y motivo</li>
          <li>Observaciones clínicas</li>
          <li>Peso (kg) y talla (cm)</li>
        </ul>
      </div>

      <div className="pc-quick-grid">
        <button type="button" className="pc-btn pc-btn-primary" onClick={() => navigate(ROUTES.PEDIATRA_CONSULTA_NEW)}>
          Nueva consulta
        </button>
        <button type="button" className="pc-btn pc-btn-secondary" onClick={() => navigate(ROUTES.PEDIATRA_PACIENTES)}>
          Elegir paciente
        </button>
      </div>
    </div>
  );
}
