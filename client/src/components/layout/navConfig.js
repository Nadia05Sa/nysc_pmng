import { ROUTES } from '../../types';

const ICONS = {
  home: '/icons/inicio.svg',
  people: '/icons/personas.svg',
  calendar: '/icons/citas.svg',
  vaccine: '/icons/vacunas.svg',
  profile: '/icons/perfil.svg',
  consult: '/icons/consultas.svg',
  growth: '/icons/crecimiento.svg',
  clinic: '/icons/inicio.svg',
  audit: '/icons/consultas.svg',
  verify: '/icons/crecimiento.svg',
};

/** Navegación inferior móvil (compacta). */
export function getMobileNav(role) {
  if (role === 'TUTOR') {
    return [
      { to: ROUTES.TUTOR_HOME, end: true, icon: ICONS.home, label: 'Inicio' },
      { to: ROUTES.TUTOR_MINORES, icon: ICONS.people, label: 'Mis hijos' },
      { to: ROUTES.TUTOR_CITAS, icon: ICONS.calendar, label: 'Citas' },
      { to: ROUTES.TUTOR_PERFIL, icon: ICONS.profile, label: 'Perfil' },
    ];
  }

  if (role === 'PEDIATRA') {
    return [
      { to: ROUTES.PEDIATRA_HOME, end: true, icon: ICONS.home, label: 'Inicio' },
      { to: ROUTES.PEDIATRA_PACIENTES, icon: ICONS.people, label: 'Pacientes' },
      { to: ROUTES.PEDIATRA_AGENDA, icon: ICONS.calendar, label: 'Citas' },
      { to: ROUTES.PEDIATRA_VACUNAS, icon: ICONS.vaccine, label: 'Vacunas' },
      { to: ROUTES.PEDIATRA_PERFIL, icon: ICONS.profile, label: 'Perfil' },
    ];
  }

  if (role === 'ADMIN' || role === 'ADMINISTRADOR') {
    return [
      { to: ROUTES.ADMIN_HOME, end: true, icon: ICONS.home, label: 'Inicio' },
      { to: ROUTES.ADMIN_USUARIOS, icon: ICONS.people, label: 'Usuarios' },
      { to: ROUTES.ADMIN_CONSULTORIOS, icon: ICONS.clinic, label: 'Consultorios' },
      { to: ROUTES.ADMIN_PERFIL, icon: ICONS.profile, label: 'Perfil' },
    ];
  }

  return [];
}

/** Navegación lateral web según Figma. */
export function getWebNav(role) {
  if (role === 'TUTOR') {
    return [
      { to: ROUTES.TUTOR_HOME, end: true, icon: ICONS.home, label: 'Inicio' },
      { to: ROUTES.TUTOR_MINORES, icon: ICONS.people, label: 'Mis hijos' },
      { to: ROUTES.TUTOR_SEGUIMIENTO, icon: ICONS.growth, label: 'Seguimiento' },
      { to: ROUTES.TUTOR_CITAS, icon: ICONS.calendar, label: 'Citas' },
      { to: ROUTES.TUTOR_PERFIL, icon: ICONS.profile, label: 'Perfil' },
    ];
  }

  if (role === 'PEDIATRA') {
    return [
      { to: ROUTES.PEDIATRA_HOME, end: true, icon: ICONS.home, label: 'Inicio' },
      { to: ROUTES.PEDIATRA_PACIENTES, icon: ICONS.people, label: 'Pacientes' },
      { to: ROUTES.PEDIATRA_CONSULTAS, icon: ICONS.consult, label: 'Consultas' },
      { to: ROUTES.PEDIATRA_CRECIMIENTO_HUB, icon: ICONS.growth, label: 'Crecimiento' },
      { to: ROUTES.PEDIATRA_VACUNAS, icon: ICONS.vaccine, label: 'Vacunas' },
      { to: ROUTES.PEDIATRA_AGENDA, icon: ICONS.calendar, label: 'Citas' },
      { to: ROUTES.PEDIATRA_PERFIL, icon: ICONS.profile, label: 'Perfil' },
    ];
  }

  if (role === 'ADMIN' || role === 'ADMINISTRADOR') {
    return [
      { to: ROUTES.ADMIN_HOME, end: true, icon: ICONS.home, label: 'Inicio' },
      { to: ROUTES.ADMIN_USUARIOS, icon: ICONS.people, label: 'Usuarios' },
      { to: ROUTES.ADMIN_CONSULTORIOS, icon: ICONS.clinic, label: 'Consultorios' },
      { to: ROUTES.ADMIN_VERIFICACIONES, icon: ICONS.verify, label: 'Verificaciones' },
      { to: ROUTES.ADMIN_INCIDENCIAS, icon: ICONS.audit, label: 'Incidencias' },
      { to: ROUTES.ADMIN_PERFIL, icon: ICONS.profile, label: 'Perfil' },
    ];
  }

  return [];
}

export function getPrimaryNav(role) {
  return getMobileNav(role);
}

export function getSecondaryNav() {
  return [];
}

export const CLINIC_NAME = 'Clínica Armonía';
