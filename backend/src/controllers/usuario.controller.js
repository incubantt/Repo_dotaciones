import { db } from '../config/database.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

// ==========================
// REGISTRO
// ==========================
export const register = async (req, res) => {
  let connection;

  try {
    const { email, password, nombre, apellido } = req.body;

    console.log('BODY:', req.body);

    if (
      !email?.trim() ||
      !password?.trim() ||
      !nombre?.trim() ||
      !apellido?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: 'Por favor completa todos los campos'
      });
    }

    const normalizedEmail = email.toLowerCase();

    connection = await db.getConnection();

    // ✅ FIX AQUÍ
    const [existingUser] = await connection.query(
      'SELECT id FROM usuarios WHERE email = ?',
      [normalizedEmail]
    );

    if (existingUser.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'El usuario ya existe'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // ✅ YA ESTABA BIEN
    const [result] = await connection.query(
      `INSERT INTO usuarios (email, password, nombre, apellido, created_at)
       VALUES (?, ?, ?, ?, NOW())`,
      [normalizedEmail, hashedPassword, nombre, apellido]
    );

    res.status(201).json({
      success: true,
      message: 'Usuario registrado exitosamente',
      userId: result.insertId
    });

  } catch (error) {
    console.error('Error en registro:', error);

    res.status(500).json({
      success: false,
      message: 'Error al registrar usuario',
      error: error.message // 👈 importante para debug
    });

  } finally {
    if (connection) connection.release();
  }
};

// ==========================
// LOGIN
// ==========================
export const login = async (req, res) => {
  let connection;

  try {
    const { email, password, rememberMe } = req.body;

    if (!email?.trim() || !password?.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Por favor proporciona email y contraseña'
      });
    }

    const normalizedEmail = email.toLowerCase();

    connection = await db.getConnection();

    const [users] = await connection.query(
      'SELECT id, email, password, nombre, apellido FROM usuarios WHERE email = ?',
      [normalizedEmail]
    );

    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales inválidas'
      });
    }

    const user = users[0];

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales inválidas'
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        nombre: user.nombre,
        apellido: user.apellido
      },
      process.env.JWT_SECRET,
      {
        expiresIn: rememberMe ? '7d' : '24h'
      }
    );

    res.json({
      success: true,
      message: 'Inicio de sesión exitoso',
      token,
      user
    });

  } catch (error) {
    console.error('Error en login:', error);

    res.status(500).json({
      success: false,
      message: 'Error al iniciar sesión'
    });

  } finally {
    if (connection) connection.release();
  }
};

// ==========================
// PERFIL
// ==========================
export const getProfile = async (req, res) => {
  let connection;

  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'No autorizado'
      });
    }

    connection = await db.getConnection();

    // ✅ FIX AQUÍ
    const [users] = await connection.query(
      `SELECT id, email, nombre, apellido FROM usuarios WHERE id = ?`,
      [userId]
    );

    res.json({
      success: true,
      user: users[0]
    });

  } catch (error) {
    console.error('Error al obtener perfil:', error);

    res.status(500).json({
      success: false,
      message: 'Error al obtener perfil'
    });

  } finally {
    if (connection) connection.release();
  }
};

// ==========================
// LISTADO
// ==========================
export const getUsuarios = async (req, res) => {
  let connection;

  try {
    connection = await db.getConnection();

    // ✅ FIX AQUÍ
    const [users] = await connection.query(
      `SELECT id, email, nombre, apellido FROM usuarios`
    );

    res.json({
      success: true,
      users
    });

  } catch (error) {
    console.error('Error al obtener usuarios:', error);

    res.status(500).json({
      success: false,
      message: 'Error al obtener usuarios'
    });

  } finally {
    if (connection) connection.release();
  }
};
``