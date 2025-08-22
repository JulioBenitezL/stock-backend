export class CreateProductoDto {
  constructor({ nombre, cantidad, unidad, precio_venta, insumos_ids }) {
    this.nombre = nombre;
    this.cantidad = cantidad;
    this.unidad = unidad;
    this.precio_venta = precio_venta;
    this.insumos_ids = insumos_ids || [];
  }

  static validate(data) {
    const errors = [];

    if (!data.nombre || typeof data.nombre !== 'string') {
      errors.push('El nombre es requerido y debe ser una cadena de texto');
    }

    if (data.cantidad !== undefined && (typeof data.cantidad !== 'number' || data.cantidad < 0)) {
      errors.push('La cantidad debe ser un número mayor o igual a 0');
    }

    if (!data.unidad || typeof data.unidad !== 'string') {
      errors.push('La unidad es requerida y debe ser una cadena de texto');
    }

    if (data.precio_venta !== undefined && (typeof data.precio_venta !== 'number' || data.precio_venta < 0)) {
      errors.push('El precio de venta debe ser un número mayor o igual a 0');
    }

    if (data.insumos_ids !== undefined && !Array.isArray(data.insumos_ids)) {
      errors.push('Los IDs de insumos deben ser un array');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

export class UpdateProductoDto {
  constructor({ nombre, cantidad, unidad, precio_venta, insumos_ids }) {
    if (nombre !== undefined) this.nombre = nombre;
    if (cantidad !== undefined) this.cantidad = cantidad;
    if (unidad !== undefined) this.unidad = unidad;
    if (precio_venta !== undefined) this.precio_venta = precio_venta;
    if (insumos_ids !== undefined) this.insumos_ids = insumos_ids;
  }

  static validate(data) {
    const errors = [];

    if (data.nombre !== undefined && (typeof data.nombre !== 'string' || data.nombre.trim() === '')) {
      errors.push('El nombre debe ser una cadena de texto válida');
    }

    if (data.cantidad !== undefined && (typeof data.cantidad !== 'number' || data.cantidad < 0)) {
      errors.push('La cantidad debe ser un número mayor o igual a 0');
    }

    if (data.unidad !== undefined && (typeof data.unidad !== 'string' || data.unidad.trim() === '')) {
      errors.push('La unidad debe ser una cadena de texto válida');
    }

    if (data.precio_venta !== undefined && (typeof data.precio_venta !== 'number' || data.precio_venta < 0)) {
      errors.push('El precio de venta debe ser un número mayor o igual a 0');
    }

    if (data.insumos_ids !== undefined && !Array.isArray(data.insumos_ids)) {
      errors.push('Los IDs de insumos deben ser un array');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

export class ProductoResponseDto {
  constructor(producto) {
    this.id = producto.id;
    this.nombre = producto.nombre;
    this.cantidad = producto.cantidad;
    this.unidad = producto.unidad;
    this.precio_venta = producto.precio_venta;
    this.insumos_ids = producto.insumos_ids;
    this.createdAt = producto.createdAt;
    this.updatedAt = producto.updatedAt;
  }
}
