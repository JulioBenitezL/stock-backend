import { VentaRepository } from '../repositories/ventaRepository.js';
import { ProductoRepository } from '../repositories/productoRepository.js';
import { CreateVentaDto, UpdateVentaDto, VentaResponseDto } from '../dtos/ventaDTO.js';
import { IVentaService } from '../interfaces/ventaInterface.js';

export class VentaService extends IVentaService {
  constructor() {
    super();
    this.ventaRepository = new VentaRepository();
    this.productoRepository = new ProductoRepository();
  }

  async getAllVentas() {
    try {
      const ventas = await this.ventaRepository.findAll();
      return ventas.map(venta => new VentaResponseDto(venta));
    } catch (error) {
      throw new Error(`Error en el servicio al obtener ventas: ${error.message}`);
    }
  }

  async getVentaById(id) {
    try {
      const venta = await this.ventaRepository.findById(id);
      return new VentaResponseDto(venta);
    } catch (error) {
      throw new Error(`Error en el servicio al obtener venta: ${error.message}`);
    }
  }

  async createVenta(ventaData) {
    try {
      // Validar datos
      const validation = CreateVentaDto.validate(ventaData);
      if (!validation.isValid) {
        throw new Error(`Datos inválidos: ${validation.errors.join(', ')}`);
      }

      // Verificar que el producto existe
      const producto = await this.productoRepository.findById(ventaData.producto_id);
      if (!producto) {
        throw new Error('El producto especificado no existe');
      }

      // Verificar que hay suficiente stock
      if (producto.cantidad < ventaData.cantidad) {
        throw new Error(`No hay suficiente stock. Stock disponible: ${producto.cantidad}`);
      }

      const createDto = new CreateVentaDto(ventaData);
      const newVenta = await this.ventaRepository.create(createDto);

      // Actualizar el stock del producto
      await this.productoRepository.updateStock(ventaData.producto_id, ventaData.cantidad, 'subtract');

      return new VentaResponseDto(newVenta);
    } catch (error) {
      throw new Error(`Error en el servicio al crear venta: ${error.message}`);
    }
  }

  async updateVenta(id, ventaData) {
    try {
      // Validar datos
      const validation = UpdateVentaDto.validate(ventaData);
      if (!validation.isValid) {
        throw new Error(`Datos inválidos: ${validation.errors.join(', ')}`);
      }

      // Obtener la venta actual
      const currentVenta = await this.ventaRepository.findById(id);

      // Si se cambia el producto, verificar que existe
      if (ventaData.producto_id && ventaData.producto_id !== currentVenta.producto_id) {
        const producto = await this.productoRepository.findById(ventaData.producto_id);
        if (!producto) {
          throw new Error('El nuevo producto especificado no existe');
        }
      }

      // Si se cambia la cantidad, verificar stock
      if (ventaData.cantidad && ventaData.cantidad !== currentVenta.cantidad) {
        const producto = await this.productoRepository.findById(
          ventaData.producto_id || currentVenta.producto_id
        );
        
        // Calcular diferencia de cantidad
        const diferencia = ventaData.cantidad - currentVenta.cantidad;
        
        if (diferencia > 0 && producto.cantidad < diferencia) {
          throw new Error(`No hay suficiente stock para el incremento. Stock disponible: ${producto.cantidad}`);
        }

        // Actualizar stock del producto
        if (diferencia !== 0) {
          const operation = diferencia > 0 ? 'subtract' : 'add';
          await this.productoRepository.updateStock(
            ventaData.producto_id || currentVenta.producto_id, 
            Math.abs(diferencia), 
            operation
          );
        }
      }

      const updateDto = new UpdateVentaDto(ventaData);
      const updatedVenta = await this.ventaRepository.update(id, updateDto);
      return new VentaResponseDto(updatedVenta);
    } catch (error) {
      throw new Error(`Error en el servicio al actualizar venta: ${error.message}`);
    }
  }

  async deleteVenta(id) {
    try {
      // Obtener la venta antes de eliminarla para devolver el stock
      const venta = await this.ventaRepository.findById(id);
      
      // Devolver el stock al producto
      await this.productoRepository.updateStock(venta.producto_id, venta.cantidad, 'add');
      
      return await this.ventaRepository.delete(id);
    } catch (error) {
      throw new Error(`Error en el servicio al eliminar venta: ${error.message}`);
    }
  }

  async getVentasByProducto(productoId) {
    try {
      const ventas = await this.ventaRepository.findByProducto(productoId);
      return ventas.map(venta => new VentaResponseDto(venta));
    } catch (error) {
      throw new Error(`Error en el servicio al obtener ventas por producto: ${error.message}`);
    }
  }

  async getVentasByDateRange(startDate, endDate) {
    try {
      const ventas = await this.ventaRepository.findByDateRange(startDate, endDate);
      return ventas.map(venta => new VentaResponseDto(venta));
    } catch (error) {
      throw new Error(`Error en el servicio al obtener ventas por fecha: ${error.message}`);
    }
  }

  async getSalesReport(startDate, endDate) {
    try {
      return await this.ventaRepository.getSalesReport(startDate, endDate);
    } catch (error) {
      throw new Error(`Error en el servicio al generar reporte de ventas: ${error.message}`);
    }
  }

  async getTotalRevenue(startDate, endDate) {
    try {
      const ventas = await this.ventaRepository.findByDateRange(startDate, endDate);
      const totalRevenue = ventas.reduce((total, venta) => {
        return total + (venta.cantidad * venta.precio_unitario);
      }, 0);
      
      return {
        total_revenue: totalRevenue,
        total_sales: ventas.length,
        period: { start: startDate, end: endDate }
      };
    } catch (error) {
      throw new Error(`Error en el servicio al calcular ingresos totales: ${error.message}`);
    }
  }
}
