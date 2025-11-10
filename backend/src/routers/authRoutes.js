import AuthController from "../controllers/authController.js";
import express from "express";
import validate from "../middlewares/validate.js";
import { registerSchema, loginSchema } from "../validators/auth.js";

const router = express.Router();
const authCon = new AuthController();

router.post("/register", validate(registerSchema), (req, res, next) => authCon.register(req, res, next));
router.post("/login", validate(loginSchema), (req, res, next) => authCon.login(req, res, next));
router.get("/logout", (req, res, next) => authCon.logout(req, res, next));

export default router;