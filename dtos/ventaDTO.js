export class CreateVentaDto {
  constructor({ producto_id, cantidad, precio_unitario, fecha }) {
    this.producto_id = producto_id;
    this.cantidad = cantidad;
    this.precio_unitario = precio_unitario;
    this.fecha = fecha;
  }

  static validate(data) {
    const errors = [];

    if (!data.producto_id || !Number.isInteger(data.producto_id) || data.producto_id <= 0) {
      errors.push('El ID del producto es requerido y debe ser un número entero positivo');
    }

    if (!data.cantidad || typeof data.cantidad !== 'number' || data.cantidad <= 0) {
      errors.push('La cantidad es requerida y debe ser un número mayor a 0');
    }

    if (!data.precio_unitario || typeof data.precio_unitario !== 'number' || data.precio_unitario <= 0) {
      errors.push('El precio unitario es requerido y debe ser un número mayor a 0');
    }

    if (data.fecha !== undefined && !(data.fecha instanceof Date) && !Date.parse(data.fecha)) {
      errors.push('La fecha debe ser una fecha válida');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

export class UpdateVentaDto {
  constructor({ producto_id, cantidad, precio_unitario, fecha }) {
    if (producto_id !== undefined) this.producto_id = producto_id;
    if (cantidad !== undefined) this.cantidad = cantidad;
    if (precio_unitario !== undefined) this.precio_unitario = precio_unitario;
    if (fecha !== undefined) this.fecha = fecha;
  }

  static validate(data) {
    const errors = [];

    if (data.producto_id !== undefined && (!Number.isInteger(data.producto_id) || data.producto_id <= 0)) {
      errors.push('El ID del producto debe ser un número entero positivo');
    }

    if (data.cantidad !== undefined && (typeof data.cantidad !== 'number' || data.cantidad <= 0)) {
      errors.push('La cantidad debe ser un número mayor a 0');
    }

    if (data.precio_unitario !== undefined && (typeof data.precio_unitario !== 'number' || data.precio_unitario <= 0)) {
      errors.push('El precio unitario debe ser un número mayor a 0');
    }

    if (data.fecha !== undefined && !(data.fecha instanceof Date) && !Date.parse(data.fecha)) {
      errors.push('La fecha debe ser una fecha válida');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

export class VentaResponseDto {
  constructor(venta) {
    this.id = venta.id;
    this.producto_id = venta.producto_id;
    this.cantidad = venta.cantidad;
    this.precio_unitario = venta.precio_unitario;
    this.fecha = venta.fecha;
    this.total = venta.cantidad * venta.precio_unitario;
    this.createdAt = venta.createdAt;
    this.updatedAt = venta.updatedAt;
    
    // Incluir información del producto si está disponible
    if (venta.Producto) {
      this.producto = {
        id: venta.Producto.id,
        nombre: venta.Producto.nombre,
        unidad: venta.Producto.unidad
      };
    }
  }
}