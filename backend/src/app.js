import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import usuarioRoutes from './routes/usuario.routes.js';
import dotacionRoutes from './routes/dotacion.routes.js';
import stockRoutes from './routes/stock.routes.js';
import { db } from './config/database.js';

dotenv.config();

const app = express();

// =======================
// ✅ MIDDLEWARES
// =======================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// =======================
// ✅ HEALTH CHECK
// =======================
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// =======================
// ✅ TEST DATABASE
// =======================
app.get('/api/test-db', async (req, res) => {
  let connection;

  try {
    connection = await db.getConnection();

    const [rows] = await connection.query('SELECT 1 as test');

    res.json({
      success: true,
      message: 'Database connection successful',
      data: rows
    });

  } catch (error) {
    console.error('Database connection error:', error);

    res.status(500).json({
      success: false,
      message: 'Database connection failed',
      error: error.message
    });

  } finally {
    if (connection) connection.release();
  }
});

// =======================
// ✅ ROUTES
// =======================

// 🔐 AUTH + USUARIOS
app.use('/api/auth', usuarioRoutes);

// 📦 DOTACIÓN
app.use('/api/dotacion', dotacionRoutes);

// 📦 STOCK
app.use('/api/stock', stockRoutes);

export default app;