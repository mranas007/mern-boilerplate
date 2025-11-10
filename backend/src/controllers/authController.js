import { registerUser, loginUser } from '../services/authService.js';

class AuthController {
	// POST /api/auth/register
	async register(req, res, next) {
		try {
			const { name, email, password } = req.body;
			const { user, token } = await registerUser({ name, email, password });
			res.status(201).json({ user: { id: user._id, name: user.name, email: user.email }, token });
		} catch (err) {
			next(err);
		}
	}

	// POST /api/auth/login
	async login(req, res, next) {
		try {
			const { email, password } = req.body;
			const { user, token } = await loginUser({ email, password });
			res.json({ user: { id: user._id, name: user.name, email: user.email }, token });
		} catch (err) {
			next(err);
		}
	}

	// GET /api/auth/logout
	async logout(req, res) {
		// With stateless JWT, logout is handled client-side by removing token.
		res.json({ message: 'Logged out' });
	}
}

export default AuthController;
