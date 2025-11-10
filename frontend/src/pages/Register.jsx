import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await register({ name, email, password });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Registration failed');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded shadow">
      <h2 className="text-2xl mb-4">Register</h2>
      {error && <div className="text-red-600 mb-2">{error}</div>}
      <form onSubmit={handleSubmit}>
        <label className="block mb-2">Name</label>
        <input className="w-full mb-3 p-2 border" value={name} onChange={(e) => setName(e.target.value)} />
        <label className="block mb-2">Email</label>
        <input className="w-full mb-3 p-2 border" value={email} onChange={(e) => setEmail(e.target.value)} />
        <label className="block mb-2">Password</label>
        <input type="password" className="w-full mb-3 p-2 border" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="w-full p-2 bg-green-600 text-white rounded">Create account</button>
      </form>
      <p className="mt-4">Already have an account? <Link to="/login" className="text-blue-600">Sign in</Link></p>
    </div>
  );
}
