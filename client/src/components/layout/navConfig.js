import { ROUTES } from '../../types';

const ICONS = {
  home: '⌂',
  kids: '◌',
  calendar: '▦',
  vaccine: '✚',
  users: '☺',
  clinic: '⌂',
  profile: '◉',
  patients: '◎',
  audit: '☰',
  catalog: '▦',
  settings: '⚙',
};

export function getPrimaryNav(role) {
  if (role === 'TUTOR') {
    return [
      { to: ROUTES.TUTOR_HOME, end: true, icon: ICONS.home, label: 'Inicio' },
      { to: ROUTES.TUTOR_MINORES, icon: ICONS.kids, label: 'Mis hijos' },
      { to: ROUTES.TUTOR_CITAS, icon: ICONS.calendar, label: 'Citas' },
      { to: ROUTES.TUTOR_PERFIL, icon: ICONS.profile, label: 'Perfil' },
    ];
  }

  if (role === 'PEDIATRA') {
    return [
      { to: ROUTES.PEDIATRA_HOME, end: true, icon: ICONS.home, label: 'Inicio' },
      { to: ROUTES.PEDIATRA_PACIENTES, icon: ICONS.patients, label: 'Pacientes' },
      { to: ROUTES.PEDIATRA_AGENDA, icon: ICONS.calendar, label: 'Citas' },
      { to: ROUTES.PEDIATRA_VACUNAS, icon: ICONS.vaccine, label: 'Vacunas' },
      { to: ROUTES.PEDIATRA_PERFIL, icon: ICONS.profile, label: 'Perfil' },
    ];
  }

  if (role === 'ADMIN' || role === 'ADMINISTRADOR') {
    return [
      { to: ROUTES.ADMIN_HOME, end: true, icon: ICONS.home, label: 'Inicio' },
      { to: ROUTES.ADMIN_USUARIOS, icon: ICONS.users, label: 'Usuarios' },
      { to: ROUTES.ADMIN_CONSULTORIOS, icon: ICONS.clinic, label: 'Consultorios' },
      { to: ROUTES.ADMIN_PERFIL, icon: ICONS.profile, label: 'Perfil' },
    ];
  }

  return [];
}

/** Enlaces adicionales solo en sidebar web (no saturan el bottom nav móvil). */
export function getSecondaryNav(role) {
  if (role === 'PEDIATRA') {
    return [
      { to: ROUTES.PEDIATRA_CONSULTA_NEW, icon: ICONS.catalog, label: 'Nueva consulta' },
    ];
  }

  if (role === 'ADMIN' || role === 'ADMINISTRADOR') {
    return [
      { to: ROUTES.ADMIN_AGENDA, icon: ICONS.calendar, label: 'Agenda' },
      { to: ROUTES.ADMIN_CATALOGOS, icon: ICONS.catalog, label: 'Catálogos' },
      { to: ROUTES.ADMIN_AUDITORIA, icon: ICONS.audit, label: 'Auditoría' },
      { to: ROUTES.ADMIN_CONFIGURACION, icon: ICONS.settings, label: 'Configuración' },
    ];
  }

  if (role === 'TUTOR') {
    return [
      { to: ROUTES.TUTOR_CITA_NEW, icon: ICONS.calendar, label: 'Solicitar cita' },
      { to: ROUTES.TUTOR_MINOR_NEW, icon: ICONS.kids, label: 'Registrar menor' },
    ];
  }

  return [];
}
