import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RoleProtectedRoute({ children, allowedRoles = [] }) {
  const { user, loading } = useAuth();
  if (loading) return null; // or a spinner
  if (!user) return <Navigate to="/login" replace />;

  const role = (user && user.role) || 'user';
  if (allowedRoles.length && !allowedRoles.includes(role)) {
    // unauthorized
    return <Navigate to="/" replace />;
  }

  return children;
}
