import { Navigate, Outlet } from 'react-router-dom';
import { useAuthContext } from './AuthContext';

export const RequireAuth = () => {
  const { isAuthenticated } = useAuthContext();

  if (!isAuthenticated)
  {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};
