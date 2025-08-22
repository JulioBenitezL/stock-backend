import { Venta, Producto, Sequelize } from '../models/index.js';
import { IVentaRepository } from '../interfaces/ventaInterface.js';

export class VentaRepository extends IVentaRepository {
  async findAll() {
    try {
      return await Venta.findAll({
        include: [
          {
            model: Producto,
            attributes: ['id', 'nombre', 'unidad', 'precio_venta']
          }
        ],
        order: [['fecha', 'DESC']]
      });
    } catch (error) {
      throw new Error(`Error al obtener todas las ventas: ${error.message}`);
    }
  }

  async findById(id) {
    try {
      const venta = await Venta.findByPk(id, {
        include: [
          {
            model: Producto,
            attributes: ['id', 'nombre', 'unidad', 'precio_venta']
          }
        ]
      });
      if (!venta) {
        throw new Error('Venta no encontrada');
      }
      return venta;
    } catch (error) {
      throw new Error(`Error al obtener la venta con ID ${id}: ${error.message}`);
    }
  }

  async create(ventaData) {
    try {
      return await Venta.create(ventaData);
    } catch (error) {
      throw new Error(`Error al crear la venta: ${error.message}`);
    }
  }

  async update(id, ventaData) {
    try {
      const venta = await this.findById(id);
      return await venta.update(ventaData);
    } catch (error) {
      throw new Error(`Error al actualizar la venta con ID ${id}: ${error.message}`);
    }
  }

  async delete(id) {
    try {
      const venta = await this.findById(id);
      await venta.destroy();
      return { message: 'Venta eliminada correctamente' };
    } catch (error) {
      throw new Error(`Error al eliminar la venta con ID ${id}: ${error.message}`);
    }
  }

  async findByProducto(productoId) {
    try {
      return await Venta.findAll({
        where: {
          producto_id: productoId
        },
        include: [
          {
            model: Producto,
            attributes: ['id', 'nombre', 'unidad', 'precio_venta']
          }
        ],
        order: [['fecha', 'DESC']]
      });
    } catch (error) {
      throw new Error(`Error al obtener ventas por producto: ${error.message}`);
    }
  }

  async findByDateRange(startDate, endDate) {
    try {
      return await Venta.findAll({
        where: {
          fecha: {
            [Sequelize.Op.between]: [startDate, endDate]
          }
        },
        include: [
          {
            model: Producto,
            attributes: ['id', 'nombre', 'unidad', 'precio_venta']
          }
        ],
        order: [['fecha', 'DESC']]
      });
    } catch (error) {
      throw new Error(`Error al obtener ventas por rango de fechas: ${error.message}`);
    }
  }

  async getTotalSalesByProduct(productoId) {
    try {
      const result = await Venta.findAll({
        where: {
          producto_id: productoId
        },
        attributes: [
          [Sequelize.fn('SUM', Sequelize.col('cantidad')), 'total_cantidad'],
          [Sequelize.fn('SUM', Sequelize.literal('cantidad * precio_unitario')), 'total_ingresos'],
          [Sequelize.fn('COUNT', Sequelize.col('id')), 'total_ventas']
        ]
      });
      return result[0];
    } catch (error) {
      throw new Error(`Error al obtener totales de ventas por producto: ${error.message}`);
    }
  }

  async getSalesReport(startDate, endDate) {
    try {
      return await Venta.findAll({
        where: {
          fecha: {
            [Sequelize.Op.between]: [startDate, endDate]
          }
        },
        attributes: [
          'producto_id',
          [Sequelize.fn('SUM', Sequelize.col('cantidad')), 'total_cantidad'],
          [Sequelize.fn('SUM', Sequelize.literal('cantidad * precio_unitario')), 'total_ingresos'],
          [Sequelize.fn('COUNT', Sequelize.col('Venta.id')), 'total_ventas'],
          [Sequelize.fn('AVG', Sequelize.col('precio_unitario')), 'precio_promedio']
        ],
        include: [
          {
            model: Producto,
            attributes: ['nombre', 'unidad']
          }
        ],
        group: ['producto_id', 'Producto.id'],
        order: [[Sequelize.literal('total_ingresos'), 'DESC']]
      });
    } catch (error) {
      throw new Error(`Error al generar reporte de ventas: ${error.message}`);
    }
  }
}
