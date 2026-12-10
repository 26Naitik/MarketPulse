import { useAuth } from '../../context/AuthContext';

export default function RoleGuard({ allowedRoles = [], children }) {
  const { user } = useAuth();

  if (!user || !allowedRoles.includes(user.role)) {
    return (
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-center">
        <h2 className="text-lg font-semibold text-rose-800">Access Denied</h2>
        <p className="mt-1 text-sm text-rose-700">
          Your role ({user?.role || 'Unknown'}) does not have permission to view this page.
        </p>
      </div>
    );
  }

  return children;
}
