import { Suspense, lazy } from 'react';
import { createBrowserRouter, RouterProvider, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { PrivateRoute, PublicRoute, RequireRole } from './routes/RouteGuards';
import AppShell from './components/layout/AppShell';
import LoadingState from './components/common/LoadingState';
import Login from './pages/auth/Login';
import Bienvenida from './pages/auth/Bienvenida';
import RecuperarPassword from './pages/auth/RecuperarPassword';
import RecuperarEnviado from './pages/auth/RecuperarEnviado';
import NotFound from './pages/NoEncontrado';
import AccessDenied from './pages/AccesoDenegado';
import { ROUTES } from './types';

const TutorInicio = lazy(() => import('./pages/tutor/Inicio'));
const TutorMenores = lazy(() => import('./pages/tutor/Menores'));
const TutorRegistrarMenor = lazy(() => import('./pages/tutor/RegistrarMenor'));
const TutorDetalleMenor = lazy(() => import('./pages/tutor/DetalleMenor'));
const TutorCitas = lazy(() => import('./pages/tutor/Citas'));
const TutorNuevaCita = lazy(() => import('./pages/tutor/NuevaCita'));
const TutorDetalleCita = lazy(() => import('./pages/tutor/DetalleCita'));
const TutorSeguimiento = lazy(() => import('./pages/tutor/Seguimiento'));
const TutorPerfil = lazy(() => import('./pages/tutor/Perfil'));

const PediatraInicio = lazy(() => import('./pages/pediatra/Inicio'));
const PediatraAgenda = lazy(() => import('./pages/pediatra/Agenda'));
const PediatraDetalleCita = lazy(() => import('./pages/pediatra/DetalleCita'));
const PediatraPacientes = lazy(() => import('./pages/pediatra/Pacientes'));
const PediatraRegistrarPaciente = lazy(() => import('./pages/pediatra/RegistrarPaciente'));
const PediatraDetallePaciente = lazy(() => import('./pages/pediatra/DetallePaciente'));
const PediatraConsultas = lazy(() => import('./pages/pediatra/Consultas'));
const PediatraRegistrarConsulta = lazy(() => import('./pages/pediatra/RegistrarConsulta'));
const PediatraCrecimientoHub = lazy(() => import('./pages/pediatra/CrecimientoHub'));
const PediatraCrecimiento = lazy(() => import('./pages/pediatra/Crecimiento'));
const PediatraVacunacion = lazy(() => import('./pages/pediatra/Vacunacion'));
const PediatraVacunas = lazy(() => import('./pages/pediatra/Vacunas'));
const PediatraNuevaCita = lazy(() => import('./pages/pediatra/NuevaCita'));
const PediatraPerfil = lazy(() => import('./pages/pediatra/Perfil'));

const AdminPanel = lazy(() => import('./pages/admin/Panel'));
const AdminUsuarios = lazy(() => import('./pages/admin/Usuarios'));
const AdminPediatras = lazy(() => import('./pages/admin/Pediatras'));
const AdminConsultorios = lazy(() => import('./pages/admin/Consultorios'));
const AdminVerificaciones = lazy(() => import('./pages/admin/Verificaciones'));
const AdminIncidencias = lazy(() => import('./pages/admin/Incidencias'));
const AdminAgenda = lazy(() => import('./pages/admin/Agenda'));
const AdminCatalogos = lazy(() => import('./pages/admin/Catalogos'));
const AdminAuditoria = lazy(() => import('./pages/admin/Auditoria'));
const AdminConfiguracion = lazy(() => import('./pages/admin/Configuracion'));
const AdminPerfil = lazy(() => import('./pages/admin/Perfil'));

function RootLayout() {
  return (
    <AuthProvider>
      <Outlet />
    </AuthProvider>
  );
}

const routerBasename = (import.meta.env.BASE_URL || '/').replace(/\/$/, '') || undefined;

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <Navigate to={ROUTES.WELCOME} replace /> },
      {
        path: 'bienvenida',
        element: (
          <PublicRoute>
            <Bienvenida />
          </PublicRoute>
        ),
      },
      {
        path: 'login',
        element: (
          <PublicRoute>
            <Login />
          </PublicRoute>
        ),
      },
      {
        path: 'recuperar',
        element: (
          <PublicRoute>
            <RecuperarPassword />
          </PublicRoute>
        ),
      },
      {
        path: 'recuperar/enviado',
        element: (
          <PublicRoute>
            <RecuperarEnviado />
          </PublicRoute>
        ),
      },
      {
        element: <PrivateRoute />,
        children: [
          {
            element: <AppShell />,
            children: [
              {
                path: 'tutor',
                element: <RequireRole allowedRoles={['TUTOR']} />,
                children: [
                  { index: true, element: <TutorInicio /> },
                  { path: 'menores', element: <TutorMenores /> },
                  { path: 'menores/nuevo', element: <TutorRegistrarMenor /> },
                  { path: 'menores/:minorId', element: <TutorDetalleMenor /> },
                  { path: 'seguimiento', element: <TutorSeguimiento /> },
                  { path: 'citas', element: <TutorCitas /> },
                  { path: 'citas/nueva', element: <TutorNuevaCita /> },
                  { path: 'citas/:appointmentId', element: <TutorDetalleCita /> },
                  { path: 'perfil', element: <TutorPerfil /> },
                ],
              },
              {
                path: 'pediatra',
                element: <RequireRole allowedRoles={['PEDIATRA']} />,
                children: [
                  { index: true, element: <PediatraInicio /> },
                  { path: 'agenda', element: <PediatraAgenda /> },
                  { path: 'citas/nueva', element: <PediatraNuevaCita /> },
                  { path: 'citas/:appointmentId', element: <PediatraDetalleCita /> },
                  { path: 'pacientes', element: <PediatraPacientes /> },
                  { path: 'pacientes/nuevo', element: <PediatraRegistrarPaciente /> },
                  { path: 'pacientes/:minorId', element: <PediatraDetallePaciente /> },
                  { path: 'consultas', element: <PediatraConsultas /> },
                  { path: 'consultas/nueva', element: <PediatraRegistrarConsulta /> },
                  { path: 'crecimiento', element: <PediatraCrecimientoHub /> },
                  { path: 'pacientes/:minorId/crecimiento', element: <PediatraCrecimiento /> },
                  { path: 'pacientes/:minorId/vacunacion', element: <PediatraVacunacion /> },
                  { path: 'vacunas', element: <PediatraVacunas /> },
                  { path: 'perfil', element: <PediatraPerfil /> },
                ],
              },
              {
                path: 'admin',
                element: <RequireRole allowedRoles={['ADMIN', 'ADMINISTRADOR']} />,
                children: [
                  { index: true, element: <AdminPanel /> },
                  { path: 'usuarios', element: <AdminUsuarios /> },
                  { path: 'pediatras', element: <AdminPediatras /> },
                  { path: 'consultorios', element: <AdminConsultorios /> },
                  { path: 'verificaciones', element: <AdminVerificaciones /> },
                  { path: 'incidencias', element: <AdminIncidencias /> },
                  { path: 'agenda', element: <AdminAgenda /> },
                  { path: 'catalogos', element: <AdminCatalogos /> },
                  { path: 'auditoria', element: <AdminAuditoria /> },
                  { path: 'configuracion', element: <AdminConfiguracion /> },
                  { path: 'perfil', element: <AdminPerfil /> },
                ],
              },
            ],
          },
        ],
      },
      { path: 'acceso-denegado', element: <AccessDenied /> },
      { path: 'no-encontrado', element: <NotFound /> },
      { path: '*', element: <NotFound /> },
    ],
  },
], { basename: routerBasename });

export default function App() {
  return (
    <Suspense
      fallback={
        <div className="pc-app">
          <div className="pc-auth">
            <LoadingState message="Cargando PediControl…" />
          </div>
        </div>
      }
    >
      <RouterProvider router={router} />
    </Suspense>
  );
}
