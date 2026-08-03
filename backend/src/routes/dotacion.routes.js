import express from 'express';
import { crearDotacion } from '../controllers/formulario.controller.js';

const router = express.Router();

router.get('/', (req, res) => {
  res.json({ success: true, message: 'Dotación API activa' });
});

router.post('/', crearDotacion);

export default router;
