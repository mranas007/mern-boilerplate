import client from '../api/client';

export async function register(payload) {
  const res = await client.post('/api/auth/register', payload);
  return res.data;
}

export async function login(payload) {
  const res = await client.post('/api/auth/login', payload);
  return res.data;
}

export async function logout() {
  const res = await client.get('/api/auth/logout');
  return res.data;
}
