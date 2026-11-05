class ProductModel {
  constructor(id_producto, codigo_barras, nombre_producto, precio_venta, stock, id_categoria) {
    this.id_producto = id_producto;
    this.codigo_barras = codigo_barras;
    this.nombre_producto = nombre_producto;
    this.precio_venta = precio_venta;
    this.stock = stock;
    this.id_categoria = id_categoria;
  }

  // Regla de negocio: comprobar disponibilidad para ventas
  tieneStockSuficiente(cantidadRequerida) {
    if (
      !Number.isSafeInteger(cantidadRequerida) ||
      cantidadRequerida <= 0
    ) {
      return false;
    }

    return this.stock >= cantidadRequerida;
  }

  // Regla de negocio: notificación de bajo inventario
  requiereReabastecimiento(stockMinimo = 5) {
    if (
      !Number.isSafeInteger(stockMinimo) ||
      stockMinimo < 0
    ) {
      return false;
    }

    return this.stock <= stockMinimo;
  }
}

module.exports = ProductModel;