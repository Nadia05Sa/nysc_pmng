import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import LoadingState from '../components/common/LoadingState';
import { ROUTES } from '../types';

function GuardLoading() {
  return (
    <div className="pc-app">
      <div className="pc-auth">
        <LoadingState message="Comprobando sesión…" />
      </div>
    </div>
  );
}

export const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading, user } = useAuth();
  const location = useLocation();

  if (loading) return <GuardLoading />;

  if (isAuthenticated) {
    const role = user?.role;
    const to =
      role === 'PEDIATRA'
        ? ROUTES.PEDIATRA_HOME
        : role === 'ADMIN' || role === 'ADMINISTRADOR'
          ? ROUTES.ADMIN_HOME
          : ROUTES.TUTOR_HOME;
    return <Navigate to={to} replace state={{ background: location }} />;
  }

  return children;
};

export const PrivateRoute = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return <GuardLoading />;

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.WELCOME} replace />;
  }

  return <Outlet />;
};

export const RequireRole = ({ allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) return <GuardLoading />;

  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to={ROUTES.ACCESO_DENEGADO} replace />;
  }

  return <Outlet />;
};
