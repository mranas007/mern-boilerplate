import { Link } from 'react-router-dom';

export default function PublicLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow px-6 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link to="/" className="font-bold">My App</Link>
          <div className="space-x-4">
            <Link to="/login" className="text-sm text-gray-700">Login</Link>
            <Link to="/register" className="text-sm text-gray-700">Register</Link>
          </div>
        </div>
      </nav>
      <main className="max-w-6xl mx-auto p-6">{children}</main>
    </div>
  );
}
