export class CreateInsumoDto {
  constructor({ nombre, cantidad, unidad, precio_unitario }) {
    this.nombre = nombre;
    this.cantidad = cantidad;
    this.unidad = unidad;
    this.precio_unitario = precio_unitario;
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

    if (data.precio_unitario !== undefined && (typeof data.precio_unitario !== 'number' || data.precio_unitario < 0)) {
      errors.push('El precio unitario debe ser un número mayor o igual a 0');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

export class UpdateInsumoDto {
  constructor({ nombre, cantidad, unidad, precio_unitario }) {
    if (nombre !== undefined) this.nombre = nombre;
    if (cantidad !== undefined) this.cantidad = cantidad;
    if (unidad !== undefined) this.unidad = unidad;
    if (precio_unitario !== undefined) this.precio_unitario = precio_unitario;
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

    if (data.precio_unitario !== undefined && (typeof data.precio_unitario !== 'number' || data.precio_unitario < 0)) {
      errors.push('El precio unitario debe ser un número mayor o igual a 0');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

export class InsumoResponseDto {
  constructor(insumo) {
    this.id = insumo.id;
    this.nombre = insumo.nombre;
    this.cantidad = insumo.cantidad;
    this.unidad = insumo.unidad;
    this.precio_unitario = insumo.precio_unitario;
    this.createdAt = insumo.createdAt;
    this.updatedAt = insumo.updatedAt;
  }
}
