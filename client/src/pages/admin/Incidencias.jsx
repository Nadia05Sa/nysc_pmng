import PageHeader from '../../components/layout/PageHeader';
import { EmptyState } from '../../components/common';

export default function Incidencias() {
  return (
    <div className="pc-stack">
      <PageHeader
        title="Incidencias"
        subtitle="Listado, detalle, seguimiento y resolución. El administrador no obtiene acceso clínico automático."
      />

      <div className="pc-demo-banner" role="note">
        No hay incidencias abiertas en esta demostración.
      </div>

      <EmptyState
        title="Sin incidencias abiertas"
        message="Cuando se registren incidencias aparecerán aquí para seguimiento y resolución."
      />
    </div>
  );
}
