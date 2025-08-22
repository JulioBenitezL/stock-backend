import { ProduccionRepository } from '../repositories/produccionRepository.js';
import { ProductoRepository } from '../repositories/productoRepository.js';
import { InsumoRepository } from '../repositories/insumoRepository.js';
import { CreateProduccionDto, UpdateProduccionDto, ProduccionResponseDto } from '../dtos/produccionDto.js';
import { IProduccionService } from '../interfaces/produccionInterface.js';

export class ProduccionService extends IProduccionService {
  constructor() {
    super();
    this.produccionRepository = new ProduccionRepository();
    this.productoRepository = new ProductoRepository();
    this.insumoRepository = new InsumoRepository();
  }

  async getAllProducciones() {
    try {
      const producciones = await this.produccionRepository.findAll();
      return producciones.map(produccion => new ProduccionResponseDto(produccion));
    } catch (error) {
      throw new Error(`Error en el servicio al obtener producciones: ${error.message}`);
    }
  }

  async getProduccionById(id) {
    try {
      const produccion = await this.produccionRepository.findById(id);
      return new ProduccionResponseDto(produccion);
    } catch (error) {
      throw new Error(`Error en el servicio al obtener producción: ${error.message}`);
    }
  }

  async createProduccion(produccionData) {
    try {
      console.log('Datos recibidos en createProduccion:', produccionData); // Debug
      
      // Validar datos
      const validation = CreateProduccionDto.validate(produccionData);
      if (!validation.isValid) {
        throw new Error(`Datos inválidos: ${validation.errors.join(', ')}`);
      }

      let producto;
      
      // Si se proporciona un producto_id, verificar que existe
      if (produccionData.producto_id && produccionData.producto_id > 0) {
        try {
          producto = await this.productoRepository.findById(produccionData.producto_id);
        } catch (error) {
          // Si no existe, lo crearemos más adelante
          producto = null;
        }
      }

      // Si no existe el producto o no se proporcionó ID, crear un nuevo producto
      if (!producto) {
        const precioVenta = produccionData.precio_venta !== undefined ? produccionData.precio_venta : 0;
        
        const newProducto = {
          nombre: produccionData.nombre_producto,
          cantidad: 0, // Inicialmente 0, se actualizará después de la producción
          unidad: produccionData.unidad_producto,
          precio_venta: precioVenta, // Usar el precio proporcionado o 0 por defecto
          insumos_ids: produccionData.insumos ? produccionData.insumos.map(i => i.insumo_id) : []
        };

        console.log('Creando nuevo producto con precio_venta:', precioVenta); // Debug
        console.log('Datos del nuevo producto:', newProducto); // Debug
        producto = await this.productoRepository.create(newProducto);
        // Actualizar el producto_id en los datos de producción
        produccionData.producto_id = producto.id;
      }

      // Si se especifican insumos, validar stock disponible
      if (produccionData.insumos && produccionData.insumos.length > 0) {
        for (const insumoData of produccionData.insumos) {
          const insumo = await this.insumoRepository.findById(insumoData.insumo_id);
          if (!insumo) {
            throw new Error(`El insumo con ID ${insumoData.insumo_id} no existe`);
          }

          if (insumo.cantidad < insumoData.cantidad_utilizada) {
            throw new Error(`No hay suficiente stock del insumo ${insumo.nombre}. Stock disponible: ${insumo.cantidad}, requerido: ${insumoData.cantidad_utilizada}`);
          }
        }

        // Si todas las validaciones pasaron, descontar los insumos del stock
        for (const insumoData of produccionData.insumos) {
          await this.insumoRepository.updateStock(
            insumoData.insumo_id,
            insumoData.cantidad_utilizada,
            'subtract'
          );
        }
      }

      // Crear la producción
      const createDto = new CreateProduccionDto(produccionData);
      const newProduccion = await this.produccionRepository.create(createDto);

      // Si hay insumos, crear las relaciones en ProduccionInsumo
      if (produccionData.insumos && produccionData.insumos.length > 0) {
        for (const insumoData of produccionData.insumos) {
          await this.produccionRepository.createProduccionInsumo({
            produccion_id: newProduccion.id,
            insumo_id: insumoData.insumo_id,
            cantidad_utilizada: insumoData.cantidad_utilizada
          });
        }
      }

      // Actualizar el stock del producto sumando la cantidad producida
      await this.productoRepository.updateStock(
        produccionData.producto_id, 
        produccionData.cantidad_producida, 
        'add'
      );

      return new ProduccionResponseDto(newProduccion);
    } catch (error) {
      throw new Error(`Error en el servicio al crear producción: ${error.message}`);
    }
  }

  async updateProduccion(id, produccionData) {
    try {
      // Validar datos
      const validation = UpdateProduccionDto.validate(produccionData);
      if (!validation.isValid) {
        throw new Error(`Datos inválidos: ${validation.errors.join(', ')}`);
      }

      // Obtener la producción actual
      const currentProduccion = await this.produccionRepository.findById(id);

      // Si se cambia el producto, verificar que existe
      if (produccionData.producto_id && produccionData.producto_id !== currentProduccion.producto_id) {
        const producto = await this.productoRepository.findById(produccionData.producto_id);
        if (!producto) {
          throw new Error('El nuevo producto especificado no existe');
        }
      }

      // Si se cambia la cantidad producida, actualizar el stock
      if (produccionData.cantidad_producida && produccionData.cantidad_producida !== currentProduccion.cantidad_producida) {
        // Primero revertir la cantidad anterior
        await this.productoRepository.updateStock(
          currentProduccion.producto_id, 
          currentProduccion.cantidad_producida, 
          'subtract'
        );

        // Luego agregar la nueva cantidad
        await this.productoRepository.updateStock(
          produccionData.producto_id || currentProduccion.producto_id, 
          produccionData.cantidad_producida, 
          'add'
        );
      }

      const updateDto = new UpdateProduccionDto(produccionData);
      const updatedProduccion = await this.produccionRepository.update(id, updateDto);
      return new ProduccionResponseDto(updatedProduccion);
    } catch (error) {
      throw new Error(`Error en el servicio al actualizar producción: ${error.message}`);
    }
  }

  async deleteProduccion(id) {
    try {
      // Obtener la producción antes de eliminarla para revertir el stock
      const produccion = await this.produccionRepository.findById(id);
      
      // Revertir el stock del producto restando la cantidad producida
      await this.productoRepository.updateStock(
        produccion.producto_id, 
        produccion.cantidad_producida, 
        'subtract'
      );
      
      return await this.produccionRepository.delete(id);
    } catch (error) {
      throw new Error(`Error en el servicio al eliminar producción: ${error.message}`);
    }
  }

  async getProduccionesByProducto(productoId) {
    try {
      const producciones = await this.produccionRepository.findByProducto(productoId);
      return producciones.map(produccion => new ProduccionResponseDto(produccion));
    } catch (error) {
      throw new Error(`Error en el servicio al obtener producciones por producto: ${error.message}`);
    }
  }

  async getProduccionesByDateRange(startDate, endDate) {
    try {
      const producciones = await this.produccionRepository.findByDateRange(startDate, endDate);
      return producciones.map(produccion => new ProduccionResponseDto(produccion));
    } catch (error) {
      throw new Error(`Error en el servicio al obtener producciones por fecha: ${error.message}`);
    }
  }

  async getProductionReport(startDate, endDate) {
    try {
      return await this.produccionRepository.getProductionReport(startDate, endDate);
    } catch (error) {
      throw new Error(`Error en el servicio al generar reporte de producción: ${error.message}`);
    }
  }

  async getTotalProduction(startDate, endDate) {
    try {
      const producciones = await this.produccionRepository.findByDateRange(startDate, endDate);
      const totalProduction = producciones.reduce((total, produccion) => {
        return total + produccion.cantidad_producida;
      }, 0);
      
      return {
        total_production: totalProduction,
        total_records: producciones.length,
        period: { start: startDate, end: endDate }
      };
    } catch (error) {
      throw new Error(`Error en el servicio al calcular producción total: ${error.message}`);
    }
  }
}
