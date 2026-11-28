const db = require("../config/database");
const ProductModel = require("../models/product.model");

// Validar que un identificador sea un entero positivo
const isValidId = (value) => {
  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0;
};

// Validar y normalizar un precio
const normalizePrice = (value) => {
  if (
    (typeof value !== "number" && typeof value !== "string") ||
    String(value).trim() === ""
  ) {
    return null;
  }

  const price = Number(value);

  return Number.isFinite(price) && price > 0 ? price : null;
};

// Validar y normalizar una cantidad de inventario
const normalizeStock = (value) => {
  if (
    (typeof value !== "number" && typeof value !== "string") ||
    String(value).trim() === ""
  ) {
    return null;
  }

  const quantity = Number(value);

  return Number.isSafeInteger(quantity) && quantity >= 0 ? quantity : null;
};

// 1. Obtener todos los productos con la información de su categoría
exports.getProducts = async (req, res) => {
  try {
    const query = `
      SELECT p.*, c.nombre_categoria
      FROM productos p
      LEFT JOIN categorias c ON p.id_categoria = c.id_categoria
      ORDER BY p.id_producto DESC
    `;

    const [products] = await db.query(query);

    const productsWithInventoryStatus = products.map((product) => {
      const productModel = new ProductModel(
        product.id_producto,
        product.codigo_barras,
        product.nombre_producto,
        product.precio_venta,
        product.stock,
        product.id_categoria,
      );

      return {
        ...product,
        requiere_reabastecimiento: productModel.requiereReabastecimiento(),
      };
    });

    return res.status(200).json({
      success: true,
      data: productsWithInventoryStatus,
    });
  } catch (error) {
    console.error("[Products] Error al consultar productos:", error.message);

    if (
      error.code === "ECONNREFUSED" ||
      error.code === "PROTOCOL_CONNECTION_LOST" ||
      error.code === "ECONNRESET"
    ) {
      return res.status(503).json({
        success: false,
        message:
          "No fue posible conectar con la base de datos. Verifica que el servicio MySQL esté funcionando.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Error interno al consultar los productos",
    });
  }
};

// 2. Registrar un nuevo producto en el inventario
exports.createProduct = async (req, res) => {
  try {
    const {
      codigo_barras,
      nombre_producto,
      precio_venta,
      stock,
      id_categoria,
    } = req.body || {};

    // Validar nombre
    if (typeof nombre_producto !== "string" || !nombre_producto.trim()) {
      return res.status(400).json({
        success: false,
        message: "El nombre del producto es obligatorio y debe ser texto",
      });
    }

    // Normalizar nombre
    const nombreNormalizado = nombre_producto.trim();

    // Validar precio
    const precioNormalizado = normalizePrice(precio_venta);

    if (precioNormalizado === null) {
      return res.status(400).json({
        success: false,
        message: "El precio de venta debe ser un número mayor que cero",
      });
    }

    // Validar categoría
    if (!isValidId(id_categoria)) {
      return res.status(400).json({
        success: false,
        message: "El identificador de la categoría debe ser un entero positivo",
      });
    }

    // Validar stock. Si no se proporciona, su valor será cero.
    const stockNormalizado = stock === undefined ? 0 : normalizeStock(stock);

    if (stockNormalizado === null) {
      return res.status(400).json({
        success: false,
        message: "El stock debe ser un número entero mayor o igual a cero",
      });
    }

    // Validar código de barras opcional
    if (
      codigo_barras !== undefined &&
      codigo_barras !== null &&
      typeof codigo_barras !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "El código de barras debe ser texto o null",
      });
    }

    const codigoNormalizado =
      typeof codigo_barras === "string" && codigo_barras.trim()
        ? codigo_barras.trim()
        : null;

    const query = `
      INSERT INTO productos
      (codigo_barras, nombre_producto, precio_venta, stock, id_categoria)
      VALUES (?, ?, ?, ?, ?)
    `;

    const [result] = await db.query(query, [
      codigoNormalizado,
      nombreNormalizado,
      precioNormalizado,
      stockNormalizado,
      Number(id_categoria),
    ]);

    return res.status(201).json({
      success: true,
      message: "Producto registrado exitosamente",
      data: {
        id_producto: result.insertId,
        codigo_barras: codigoNormalizado,
        nombre_producto: nombreNormalizado,
        precio_venta: precioNormalizado,
        stock: stockNormalizado,
        id_categoria: Number(id_categoria),
      },
    });
  } catch (error) {
    console.error("[Products] Error al registrar producto:", error.message);
    if (
      error.code === "ECONNREFUSED" ||
      error.code === "PROTOCOL_CONNECTION_LOST" ||
      error.code === "ECONNRESET"
    ) {
      return res.status(503).json({
        success: false,
        message:
          "No fue posible conectar con la base de datos. Verifica que el servicio MySQL esté funcionando.",
      });
    }

    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        success: false,
        message: "El código de barras ya está registrado",
      });
    }

    if (error.code === "ER_NO_REFERENCED_ROW_2") {
      return res.status(400).json({
        success: false,
        message: "La categoría indicada no existe",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Error interno al registrar el producto",
    });
  }
};

// 3. Actualizar un producto existente por ID
exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const body = req.body || {};

    // Validar identificador
    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "El identificador del producto no es válido",
      });
    }

    // Verificar que se hayan enviado datos
    const allowedFields = [
      "codigo_barras",
      "nombre_producto",
      "precio_venta",
      "stock",
      "id_categoria",
    ];

    const fieldsProvided = allowedFields.filter((field) =>
      Object.prototype.hasOwnProperty.call(body, field),
    );

    if (fieldsProvided.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Debe proporcionar al menos un campo para actualizar",
      });
    }

    // Consultar el producto actual
    const [products] = await db.query(
      "SELECT * FROM productos WHERE id_producto = ?",
      [Number(id)],
    );

    if (products.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Producto no encontrado",
      });
    }

    const productoActual = products[0];

    // Conservar los valores actuales de los campos no enviados
    let nuevoCodigo = productoActual.codigo_barras;
    let nuevoNombre = productoActual.nombre_producto;
    let nuevoPrecio = productoActual.precio_venta;
    let nuevoStock = productoActual.stock;
    let nuevaCategoria = productoActual.id_categoria;

    // Validar código de barras si se proporciona
    if (Object.prototype.hasOwnProperty.call(body, "codigo_barras")) {
      if (
        body.codigo_barras !== null &&
        typeof body.codigo_barras !== "string"
      ) {
        return res.status(400).json({
          success: false,
          message: "El código de barras debe ser texto o null",
        });
      }

      nuevoCodigo =
        typeof body.codigo_barras === "string" && body.codigo_barras.trim()
          ? body.codigo_barras.trim()
          : null;
    }

    // Validar nombre si se proporciona
    if (Object.prototype.hasOwnProperty.call(body, "nombre_producto")) {
      if (
        typeof body.nombre_producto !== "string" ||
        !body.nombre_producto.trim()
      ) {
        return res.status(400).json({
          success: false,
          message:
            "El nombre del producto debe ser texto y no puede estar vacío",
        });
      }

      nuevoNombre = body.nombre_producto.trim();
    }

    // Validar precio si se proporciona
    if (Object.prototype.hasOwnProperty.call(body, "precio_venta")) {
      nuevoPrecio = normalizePrice(body.precio_venta);

      if (nuevoPrecio === null) {
        return res.status(400).json({
          success: false,
          message: "El precio de venta debe ser un número mayor que cero",
        });
      }
    }

    // Validar stock si se proporciona
    if (Object.prototype.hasOwnProperty.call(body, "stock")) {
      nuevoStock = normalizeStock(body.stock);

      if (nuevoStock === null) {
        return res.status(400).json({
          success: false,
          message: "El stock debe ser un número entero mayor o igual a cero",
        });
      }
    }

    // Validar categoría si se proporciona
    if (Object.prototype.hasOwnProperty.call(body, "id_categoria")) {
      if (!isValidId(body.id_categoria)) {
        return res.status(400).json({
          success: false,
          message:
            "El identificador de la categoría debe ser un entero positivo",
        });
      }

      nuevaCategoria = Number(body.id_categoria);
    }

    const query = `
      UPDATE productos
      SET codigo_barras = ?,
          nombre_producto = ?,
          precio_venta = ?,
          stock = ?,
          id_categoria = ?
      WHERE id_producto = ?
    `;

    await db.query(query, [
      nuevoCodigo,
      nuevoNombre,
      nuevoPrecio,
      nuevoStock,
      nuevaCategoria,
      Number(id),
    ]);

    return res.status(200).json({
      success: true,
      message: "Producto actualizado correctamente",
    });
  } catch (error) {
    console.error("[Products] Error al actualizar producto:", error.message);

    if (
      error.code === "ECONNREFUSED" ||
      error.code === "PROTOCOL_CONNECTION_LOST" ||
      error.code === "ECONNRESET"
    ) {
      return res.status(503).json({
        success: false,
        message:
          "No fue posible conectar con la base de datos. Verifica que el servicio MySQL esté funcionando.",
      });
    }

    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        success: false,
        message: "El código de barras ya está registrado",
      });
    }

    if (error.code === "ER_NO_REFERENCED_ROW_2") {
      return res.status(400).json({
        success: false,
        message: "La categoría indicada no existe",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Error interno al actualizar el producto",
    });
  }
};

// 4. Eliminar un producto del inventario por su ID
exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    // Validar identificador
    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "El identificador del producto no es válido",
      });
    }

    const query = "DELETE FROM productos WHERE id_producto = ?";
    const [result] = await db.query(query, [Number(id)]);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "No se encontró el producto a eliminar",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Producto eliminado correctamente de la base de datos",
    });
  } catch (error) {
    console.error("[Products] Error al eliminar producto:", error.message);

    if (
      error.code === "ECONNREFUSED" ||
      error.code === "PROTOCOL_CONNECTION_LOST" ||
      error.code === "ECONNRESET"
    ) {
      return res.status(503).json({
        success: false,
        message:
          "No fue posible conectar con la base de datos. Verifica que el servicio MySQL esté funcionando.",
      });
    }

    if (error.code === "ER_ROW_IS_REFERENCED_2") {
      return res.status(409).json({
        success: false,
        message:
          "No se puede eliminar el producto porque está vinculado a otros registros",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Error interno al eliminar el producto",
    });
  }
};
