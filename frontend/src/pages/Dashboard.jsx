import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user, logout } = useAuth();
  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white rounded shadow">
      <h1 className="text-2xl mb-4">Welcome, {user?.name}</h1>
      <p className="mb-4">This is a protected dashboard area.</p>
      <button className="px-4 py-2 bg-red-500 text-white rounded" onClick={logout}>Log out</button>
    </div>
  );
}
