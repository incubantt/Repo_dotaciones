import { db } from '../config/database.js';

export const getStock = async (req, res) => {
  try {
    const [rows] = await db.execute(
      `SELECT item AS producto, COALESCE(talla, '') AS talla, SUM(cantidad) AS cantidad
       FROM dotaciones
       GROUP BY item, talla
       ORDER BY producto, talla`
    );

    res.json({
      success: true,
      stock: rows.map(row => ({
        producto: row.producto,
        talla: row.talla,
        cantidad: Number(row.cantidad) || 0
      }))
    });
  } catch (error) {
    console.error('Error al obtener stock:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener stock',
      error: error.message
    });
  }
};

export const addStock = async (req, res) => {
  try {
    const { producto, talla, cantidad } = req.body;
    const qty = Number(cantidad);

    if (!producto?.trim() || qty <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Producto y cantidad válidos son obligatorios'
      });
    }

    await db.execute(
      `INSERT INTO dotaciones (area, item, talla, cantidad, fecha)
       VALUES (?, ?, ?, ?, NOW())`,
      ['stock', producto.trim(), talla?.trim() || '', qty]
    );

    return getStock(req, res);
  } catch (error) {
    console.error('Error al agregar stock:', error);
    res.status(500).json({
      success: false,
      message: 'Error al agregar stock',
      error: error.message
    });
  }
};

export const withdrawStock = async (req, res) => {
  try {
    const { producto, talla, cantidad } = req.body;
    const qty = Number(cantidad);

    if (!producto?.trim() || qty <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Producto y cantidad válidos son obligatorios'
      });
    }

    const [rows] = await db.execute(
      `SELECT COALESCE(SUM(cantidad), 0) AS total
       FROM dotaciones
       WHERE item = ? AND COALESCE(talla, '') = ?`,
      [producto.trim(), talla?.trim() || '']
    );

    const available = Number(rows[0]?.total) || 0;
    if (qty > available) {
      return res.status(400).json({
        success: false,
        message: `Cantidad insuficiente. Solo hay ${available} unidades disponibles.`
      });
    }

    await db.execute(
      `INSERT INTO dotaciones (area, item, talla, cantidad, fecha)
       VALUES (?, ?, ?, ?, NOW())`,
      ['stock', producto.trim(), talla?.trim() || '', -qty]
    );

    return getStock(req, res);
  } catch (error) {
    console.error('Error al retirar stock:', error);
    res.status(500).json({
      success: false,
      message: 'Error al retirar stock',
      error: error.message
    });
  }
};
