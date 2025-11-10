import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function UserLayout({ children }) {
  const { user, logout } = useAuth();
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow px-6 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link to="/" className="font-bold">My App</Link>
          <div className="space-x-4 flex items-center">
            <span className="text-sm text-gray-700 mr-4">{user?.name}</span>
            <Link to="/dashboard" className="text-sm text-gray-700">Dashboard</Link>
            <button onClick={logout} className="ml-4 text-sm text-red-600">Logout</button>
          </div>
        </div>
      </nav>
      <main className="max-w-6xl mx-auto p-6">{children}</main>
    </div>
  );
}
