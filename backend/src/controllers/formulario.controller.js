import { db } from '../config/database.js';

// ==========================
// ✅ Función auxiliar para extraer items individuales
// ==========================
function extraerItemsIndividuales(items) {
  const itemsArray = [];

  // Iterar sobre cada categoría en items
  for (const categoria in items) {
    const valor = items[categoria];

    // Si es un array, procesar cada item
    if (Array.isArray(valor)) {
      valor.forEach(item => {
        if (item.nombre && item.talla && item.cantidad > 0) {
          itemsArray.push({
            item: item.nombre,
            talla: item.talla,
            cantidad: parseInt(item.cantidad) || 0
          });
        }
      });
    }
  }

  return itemsArray;
}


// ==========================
// ✅ POST /api/dotacion
// ==========================
export const crearDotacion = async (req, res) => {
  try {
    console.log('➡️ Body recibido:', req.body);

    const { area, items } = req.body;

    // ✅ Validación
    if (!area || !items) {
      return res.status(400).json({
        ok: false,
        msg: 'Área e items son obligatorios'
      });
    }

    // ✅ Extraer items individuales
    const itemsArray = extraerItemsIndividuales(items);
    console.log('📦 Items a guardar:', itemsArray);

    if (itemsArray.length === 0) {
      return res.status(400).json({
        ok: false,
        msg: 'No hay items válidos para guardar'
      });
    }

    // ✅ Insertar cada item como un registro individual
    const query = `
      INSERT INTO dotaciones (area, item, talla, cantidad, fecha)
      VALUES (?, ?, ?, ?, NOW())
    `;

    const promises = itemsArray.map(itemObj =>
      db.execute(query, [area, itemObj.item, itemObj.talla, itemObj.cantidad])
    );

    const results = await Promise.all(promises);
    const totalInserted = results.reduce((acc, [result]) => acc + result.affectedRows, 0);

    return res.status(201).json({
      ok: true,
      msg: 'Dotación guardada correctamente',
      itemsGuardados: totalInserted
    });

  } catch (error) {
    console.error('❌ Error:', error);

    return res.status(500).json({
      ok: false,
      msg: 'Error del servidor',
      error: error.message
    });
  }
};