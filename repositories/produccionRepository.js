import { Produccion, Producto, ProduccionInsumo, Insumo, Sequelize } from '../models/index.js';
import { IProduccionRepository } from '../interfaces/produccionInterface.js';

export class ProduccionRepository extends IProduccionRepository {
  async findAll() {
    try {
      return await Produccion.findAll({
        include: [
          {
            model: Producto,
            as: 'producto',
            attributes: ['id', 'nombre', 'unidad', 'precio_venta']
          },
          {
            model: ProduccionInsumo,
            as: 'insumos_utilizados',
            include: [
              {
                model: Insumo,
                as: 'insumo',
                attributes: ['id', 'nombre', 'unidad', 'precio_unitario']
              }
            ]
          }
        ],
        order: [['fecha', 'DESC']]
      });
    } catch (error) {
      throw new Error(`Error al obtener todas las producciones: ${error.message}`);
    }
  }

  async findById(id) {
    try {
      const produccion = await Produccion.findByPk(id, {
        include: [
          {
            model: Producto,
            as: 'producto',
            attributes: ['id', 'nombre', 'unidad', 'precio_venta']
          },
          {
            model: ProduccionInsumo,
            as: 'insumos_utilizados',
            include: [
              {
                model: Insumo,
                as: 'insumo',
                attributes: ['id', 'nombre', 'unidad', 'precio_unitario']
              }
            ]
          }
        ]
      });
      if (!produccion) {
        throw new Error('Producción no encontrada');
      }
      return produccion;
    } catch (error) {
      throw new Error(`Error al obtener la producción con ID ${id}: ${error.message}`);
    }
  }

  async create(produccionData) {
    try {
      return await Produccion.create(produccionData);
    } catch (error) {
      throw new Error(`Error al crear la producción: ${error.message}`);
    }
  }

  async update(id, produccionData) {
    try {
      const produccion = await this.findById(id);
      return await produccion.update(produccionData);
    } catch (error) {
      throw new Error(`Error al actualizar la producción con ID ${id}: ${error.message}`);
    }
  }

  async delete(id) {
    try {
      const produccion = await this.findById(id);
      await produccion.destroy();
      return { message: 'Producción eliminada correctamente' };
    } catch (error) {
      throw new Error(`Error al eliminar la producción con ID ${id}: ${error.message}`);
    }
  }

  async findByProducto(productoId) {
    try {
      return await Produccion.findAll({
        where: {
          producto_id: productoId
        },
        include: [
          {
            model: Producto,
            as: 'producto',
            attributes: ['id', 'nombre', 'unidad', 'precio_venta']
          }
        ],
        order: [['fecha', 'DESC']]
      });
    } catch (error) {
      throw new Error(`Error al obtener producciones por producto: ${error.message}`);
    }
  }

  async findByDateRange(startDate, endDate) {
    try {
      return await Produccion.findAll({
        where: {
          fecha: {
            [Sequelize.Op.between]: [startDate, endDate]
          }
        },
        include: [
          {
            model: Producto,
            as: 'producto',
            attributes: ['id', 'nombre', 'unidad', 'precio_venta']
          }
        ],
        order: [['fecha', 'DESC']]
      });
    } catch (error) {
      throw new Error(`Error al obtener producciones por rango de fechas: ${error.message}`);
    }
  }

  async getTotalProductionByProduct(productoId) {
    try {
      const result = await Produccion.findAll({
        where: {
          producto_id: productoId
        },
        attributes: [
          [Sequelize.fn('SUM', Sequelize.col('cantidad_producida')), 'total_producido'],
          [Sequelize.fn('COUNT', Sequelize.col('id')), 'total_producciones']
        ]
      });
      return result[0];
    } catch (error) {
      throw new Error(`Error al obtener totales de producción por producto: ${error.message}`);
    }
  }

  async getProductionReport(startDate, endDate) {
    try {
      return await Produccion.findAll({
        where: {
          fecha: {
            [Sequelize.Op.between]: [startDate, endDate]
          }
        },
        attributes: [
          'producto_id',
          [Sequelize.fn('SUM', Sequelize.col('cantidad_producida')), 'total_producido'],
          [Sequelize.fn('COUNT', Sequelize.col('Produccion.id')), 'total_producciones'],
          [Sequelize.fn('AVG', Sequelize.col('cantidad_producida')), 'promedio_por_produccion']
        ],
        include: [
          {
            model: Producto,
            as: 'producto',
            attributes: ['nombre', 'unidad']
          }
        ],
        group: ['producto_id', 'producto.id'],
        order: [[Sequelize.literal('total_producido'), 'DESC']]
      });
    } catch (error) {
      throw new Error(`Error al generar reporte de producción: ${error.message}`);
    }
  }

  async createProduccionInsumo(data) {
    try {
      return await ProduccionInsumo.create(data);
    } catch (error) {
      throw new Error(`Error al crear relación producción-insumo: ${error.message}`);
    }
  }

  async deleteProduccionInsumos(produccionId) {
    try {
      return await ProduccionInsumo.destroy({
        where: {
          produccion_id: produccionId
        }
      });
    } catch (error) {
      throw new Error(`Error al eliminar insumos de la producción: ${error.message}`);
    }
  }
}
