export class CreateProduccionDto {
  constructor({ nombre_producto, cantidad_producida, unidad_producto, fecha, producto_id, precio_venta, insumos }) {
    this.nombre_producto = nombre_producto;
    this.cantidad_producida = cantidad_producida;
    this.unidad_producto = unidad_producto || 'unidades';
    this.fecha = fecha;
    this.producto_id = producto_id || null; // Ahora puede ser null
    this.precio_venta = precio_venta || null; // Precio de venta para productos nuevos
    this.insumos = insumos || []; // Array de { insumo_id, cantidad_utilizada }
  }

  static validate(data) {
    const errors = [];

    if (!data.nombre_producto || typeof data.nombre_producto !== 'string') {
      errors.push('El nombre del producto es requerido y debe ser una cadena de texto');
    }

    if (!data.cantidad_producida || typeof data.cantidad_producida !== 'number' || data.cantidad_producida <= 0) {
      errors.push('La cantidad producida es requerida y debe ser un número mayor a 0');
    }

    if (data.unidad_producto !== undefined && (typeof data.unidad_producto !== 'string' || data.unidad_producto.trim() === '')) {
      errors.push('La unidad del producto debe ser una cadena de texto válida');
    }

    // El producto_id ahora es opcional
    if (data.producto_id !== undefined && data.producto_id !== null && (!Number.isInteger(data.producto_id) || data.producto_id <= 0)) {
      errors.push('El ID del producto debe ser un número entero positivo o puede omitirse para crear un producto nuevo');
    }

    // Validar precio_venta si se proporciona
    if (data.precio_venta !== undefined && data.precio_venta !== null && (typeof data.precio_venta !== 'number' || data.precio_venta < 0)) {
      errors.push('El precio de venta debe ser un número mayor o igual a 0');
    }

    if (data.fecha !== undefined && !(data.fecha instanceof Date) && !Date.parse(data.fecha)) {
      errors.push('La fecha debe ser una fecha válida');
    }

    // Validar insumos utilizados
    if (data.insumos !== undefined) {
      if (!Array.isArray(data.insumos)) {
        errors.push('Los insumos deben ser un array');
      } else {
        data.insumos.forEach((insumo, index) => {
          if (!insumo.insumo_id || !Number.isInteger(insumo.insumo_id) || insumo.insumo_id <= 0) {
            errors.push(`El ID del insumo en la posición ${index} debe ser un número entero positivo`);
          }
          if (!insumo.cantidad_utilizada || typeof insumo.cantidad_utilizada !== 'number' || insumo.cantidad_utilizada <= 0) {
            errors.push(`La cantidad utilizada del insumo en la posición ${index} debe ser un número mayor a 0`);
          }
        });
      }
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

export class UpdateProduccionDto {
  constructor({ nombre_producto, cantidad_producida, unidad_producto, fecha, producto_id }) {
    if (nombre_producto !== undefined) this.nombre_producto = nombre_producto;
    if (cantidad_producida !== undefined) this.cantidad_producida = cantidad_producida;
    if (unidad_producto !== undefined) this.unidad_producto = unidad_producto;
    if (fecha !== undefined) this.fecha = fecha;
    if (producto_id !== undefined) this.producto_id = producto_id;
  }

  static validate(data) {
    const errors = [];

    if (data.nombre_producto !== undefined && (typeof data.nombre_producto !== 'string' || data.nombre_producto.trim() === '')) {
      errors.push('El nombre del producto debe ser una cadena de texto válida');
    }

    if (data.cantidad_producida !== undefined && (typeof data.cantidad_producida !== 'number' || data.cantidad_producida <= 0)) {
      errors.push('La cantidad producida debe ser un número mayor a 0');
    }

    if (data.unidad_producto !== undefined && (typeof data.unidad_producto !== 'string' || data.unidad_producto.trim() === '')) {
      errors.push('La unidad del producto debe ser una cadena de texto válida');
    }

    if (data.producto_id !== undefined && (!Number.isInteger(data.producto_id) || data.producto_id <= 0)) {
      errors.push('El ID del producto debe ser un número entero positivo');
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

export class ProduccionResponseDto {
  constructor(produccion) {
    this.id = produccion.id;
    this.nombre_producto = produccion.nombre_producto;
    this.cantidad_producida = produccion.cantidad_producida;
    this.unidad_producto = produccion.unidad_producto;
    this.fecha = produccion.fecha;
    this.producto_id = produccion.producto_id;
    this.createdAt = produccion.createdAt;
    this.updatedAt = produccion.updatedAt;
    
    // Incluir información del producto si está disponible
    if (produccion.producto) {
      this.producto = {
        id: produccion.producto.id,
        nombre: produccion.producto.nombre,
        unidad: produccion.producto.unidad,
        precio_venta: produccion.producto.precio_venta
      };
    }

    // Incluir información de los insumos utilizados si está disponible
    if (produccion.insumos_utilizados) {
      this.insumos_utilizados = produccion.insumos_utilizados.map(item => ({
        id: item.id,
        insumo_id: item.insumo_id,
        cantidad_utilizada: item.cantidad_utilizada,
        insumo: item.insumo ? {
          id: item.insumo.id,
          nombre: item.insumo.nombre,
          unidad: item.insumo.unidad,
          precio_unitario: item.insumo.precio_unitario
        } : null
      }));
    }
  }
}

