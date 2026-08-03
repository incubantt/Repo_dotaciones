import express from 'express';
import { addStock, getStock, withdrawStock } from '../controllers/stock.controller.js';

const router = express.Router();

router.get('/', getStock);
router.post('/add', addStock);
router.post('/withdraw', withdrawStock);

export default router;
