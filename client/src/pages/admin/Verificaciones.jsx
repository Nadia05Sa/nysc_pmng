import PageHeader from '../../components/layout/PageHeader';
import { EmptyState } from '../../components/common';

const DEMO = [
  {
    id: 'VF-001',
    solicitante: 'Dra. Mariana López',
    rol: 'Pediatra',
    consultorio: 'Clínica Armonía',
    fecha: '03 nov 2026',
    estado: 'Pendiente',
  },
];

export default function Verificaciones() {
  return (
    <div className="pc-stack">
      <PageHeader
        title="Verificaciones"
        subtitle="Revisión de documentación, aprobación o rechazo. Sin acceso a expedientes clínicos."
      />

      <div className="pc-demo-banner" role="note">
        Listado de demostración. En producción dependerá de solicitudes reales.
      </div>

      {DEMO.length === 0 ? (
        <EmptyState title="Sin verificaciones" message="No hay solicitudes pendientes." />
      ) : (
        <div className="pc-table-wrap pc-panel">
          <table className="pc-table">
            <thead>
              <tr>
                <th>Folio</th>
                <th>Solicitante</th>
                <th>Rol</th>
                <th>Consultorio</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {DEMO.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.solicitante}</td>
                  <td>{item.rol}</td>
                  <td>{item.consultorio}</td>
                  <td><span className="pc-badge pc-badge-warning">{item.estado}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
