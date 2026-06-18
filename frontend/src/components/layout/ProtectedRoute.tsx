import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export function ProtectedRoute(): JSX.Element {
  const { token, loading } = useAuth();

  if (loading) {
    return <div className="panel">Loading...</div>;
  }

  if (!token) {
    return <Navigate to="/auth" replace />;
  }

  return <Outlet />;
}

