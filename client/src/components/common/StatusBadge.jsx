export default function StatusBadge({ status, className = '' }) {
  const normalized = String(status || '').toLowerCase();

  const variants = {
    pendiente: 'pc-badge-warning',
    solicitada: 'pc-badge-warning',
    programada: '',
    confirmada: 'pc-badge-success',
    cancelada: 'pc-badge-danger',
    completada: '',
    en_atencion: '',
    no_asistio: 'pc-badge-danger',
    activo: 'pc-badge-success',
    inactivo: 'pc-badge-danger',
    activa: 'pc-badge-success',
    suspendida: 'pc-badge-warning',
    desactivada: 'pc-badge-danger',
  };

  const labels = {
    pendiente: 'Pendiente',
    solicitada: 'Solicitud enviada',
    programada: 'Programada',
    confirmada: 'Confirmada',
    cancelada: 'Cancelada',
    completada: 'Completada',
    en_atencion: 'En atención',
    no_asistio: 'No asistió',
    activo: 'Activo',
    inactivo: 'Inactivo',
    activa: 'Activa',
    suspendida: 'Suspendida',
    desactivada: 'Desactivada',
  };

  return (
    <span className={`pc-badge ${variants[normalized] || ''} ${className}`.trim()}>
      {labels[normalized] || status || 'Sin estado'}
    </span>
  );
}
