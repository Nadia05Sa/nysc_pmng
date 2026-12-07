export const ROLES = {
  TUTOR: 'TUTOR',
  PEDIATRA: 'PEDIATRA',
  ADMIN: 'ADMIN',
};

export const ROUTES = {
  WELCOME: '/bienvenida',
  LOGIN: '/login',
  RECOVER: '/recuperar',
  RECOVER_SENT: '/recuperar/enviado',
  TUTOR_HOME: '/tutor',
  TUTOR_MINORES: '/tutor/menores',
  TUTOR_MINOR_NEW: '/tutor/menores/nuevo',
  TUTOR_MINOR_DETAIL: '/tutor/menores/:minorId',
  TUTOR_CITAS: '/tutor/citas',
  TUTOR_CITA_NEW: '/tutor/citas/nueva',
  TUTOR_CITA_DETAIL: '/tutor/citas/:appointmentId',
  TUTOR_PERFIL: '/tutor/perfil',
  PEDIATRA_HOME: '/pediatra',
  PEDIATRA_AGENDA: '/pediatra/agenda',
  PEDIATRA_CITA_DETAIL: '/pediatra/citas/:appointmentId',
  PEDIATRA_PACIENTES: '/pediatra/pacientes',
  PEDIATRA_PATIENT_DETAIL: '/pediatra/pacientes/:minorId',
  PEDIATRA_CONSULTA_NEW: '/pediatra/consultas/nueva',
  PEDIATRA_CRECIMIENTO: '/pediatra/crecimiento',
  PEDIATRA_VACUNACION: '/pediatra/vacunacion',
  PEDIATRA_VACUNAS: '/pediatra/vacunas',
  PEDIATRA_PERFIL: '/pediatra/perfil',
  ADMIN_HOME: '/admin',
  ADMIN_USUARIOS: '/admin/usuarios',
  ADMIN_PEDIATRAS: '/admin/pediatras',
  ADMIN_CONSULTORIOS: '/admin/consultorios',
  ADMIN_AGENDA: '/admin/agenda',
  ADMIN_CATALOGOS: '/admin/catalogos',
  ADMIN_AUDITORIA: '/admin/auditoria',
  ADMIN_CONFIGURACION: '/admin/configuracion',
  ADMIN_PERFIL: '/admin/perfil',
  ACCESO_DENEGADO: '/acceso-denegado',
  NO_ENCONTRADO: '/no-encontrado',
};

export const DEMO_ACCOUNTS = {
  tutor: { correo: 'tutor@clinica.com', password: 'Tutor123!', label: 'Tutor' },
  pediatra: { correo: 'pediatra@clinica.com', password: 'Pediatra123!', label: 'Pediatra' },
  admin: { correo: 'admin@clinica.com', password: 'Admin123!', label: 'Administrador' },
};

export const API_STATUS = {
  IDLE: 'idle',
  LOADING: 'loading',
  SUCCESS: 'success',
  ERROR: 'error',
};
