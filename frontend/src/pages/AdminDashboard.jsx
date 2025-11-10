export default function AdminDashboard() {
  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded shadow">
      <h1 className="text-2xl mb-4">Admin Dashboard</h1>
      <p>Only users with the <code>admin</code> role should access this page.</p>
    </div>
  );
}
