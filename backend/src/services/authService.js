import Users from '../models/Users.js';
import { hashPassword, comparePassword } from '../utils/password.js';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'changeme';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

/*
 * @param {string} param0.name
 * @param {string} param0.email
 * @param {string} param0.password
 */
export async function registerUser({ name, email, password }) {
  const existing = await Users.findOne({ email });
  if (existing) {
    const err = new Error('Email already in use');
    err.status = 409;
    throw err;
  }

  const hash = await hashPassword(password, 10);
  const user = await Users.create({ name, email, password: hash });

  const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
  return { user, token };
}

/*
 * @param {string} param0.email
 * @param {string} param0.password
 */
export async function loginUser({ email, password }) {
  const user = await Users.findOne({ email });
  if (!user) {
    const err = new Error('Invalid Email');
    err.status = 401;
    throw err;
  }

  const ok = await comparePassword(password, user.password);
  if (!ok) {
    const err = new Error('Invalid Password');
    err.status = 401;
    throw err;
  }

  const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
  return { user, token };
}
