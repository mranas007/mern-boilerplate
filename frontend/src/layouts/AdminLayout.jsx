import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AdminLayout({ children }) {
  const { user, logout } = useAuth();
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-gray-800 text-white px-6 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link to="/admin" className="font-bold">Admin Panel</Link>
          <div className="space-x-4 flex items-center">
            <span className="text-sm">{user?.name}</span>
            <button onClick={logout} className="ml-4 text-sm text-red-300">Logout</button>
          </div>
        </div>
      </nav>
      <main className="max-w-6xl mx-auto p-6">{children}</main>
    </div>
  );
}
