import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { IS_DEMO_MODE_ENABLED } from '../../utils/demoData';
import Button from '../common/Button';

export default function Navbar({ onToggleSidebar }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleSidebar}
          className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm text-slate-600 hover:bg-slate-100 lg:hidden"
          aria-label="Toggle navigation menu"
        >
          Menu
        </button>
        <h1 className="text-sm font-semibold text-slate-700 sm:text-base">
          MarketPulse Workspace
        </h1>
        {IS_DEMO_MODE_ENABLED && user?.isDemo && (
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
            DEMO MODE • SAMPLE DATA
          </span>
        )}
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-medium text-slate-900">{user?.name}</p>
          <p className="text-xs text-slate-500">{user?.role}</p>
        </div>
        <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700 sm:hidden">
          {user?.role}
        </span>
        <Link
          to="/profile"
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
        >
          Profile
        </Link>
        <Button variant="secondary" onClick={handleLogout} className="px-3 py-1.5 text-xs">
          Logout
        </Button>
      </div>
    </header>
  );
}
