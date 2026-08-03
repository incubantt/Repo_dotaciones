import express from 'express';
import { register, login, getUsuarios } from '../controllers/usuario.controller.js';
import { authenticateToken } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/usuarios', authenticateToken, getUsuarios);

export default router;
