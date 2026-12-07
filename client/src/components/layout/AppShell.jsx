import { Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Header from './Header';
import Sidebar from './Sidebar';
import MobileNavigation from './MobileNavigation';
import PwaInstallHint from '../common/PwaInstallHint';
import OfflineBanner from '../common/OfflineBanner';

export default function AppShell() {
  const { user, logout } = useAuth();

  return (
    <div className="pc-app pc-app-shell">
      <Sidebar user={user} />
      <div className="pc-shell">
        <Header user={user} onLogout={logout} />
        <main className="pc-main">
          <div className="pc-main-inner">
            <OfflineBanner />
            <PwaInstallHint />
            <Outlet />
          </div>
        </main>
        <MobileNavigation user={user} />
      </div>
    </div>
  );
}
