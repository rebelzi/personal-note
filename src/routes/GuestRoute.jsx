import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function GuestRoute({ children }) {
  const { initializing, isAuthenticated } = useAuth();

  if (initializing) return <p>Loading...</p>;
  if (isAuthenticated) return <Navigate to="/" replace />;

  return children;
}