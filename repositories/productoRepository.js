import { Producto, Sequelize } from '../models/index.js';
import { IProductoRepository } from '../interfaces/productoInterface.js';

export class ProductoRepository extends IProductoRepository {
  async findAll() {
    try {
      return await Producto.findAll({
        order: [['id', 'ASC']]
      });
    } catch (error) {
      throw new Error(`Error al obtener todos los productos: ${error.message}`);
    }
  }

  async findById(id) {
    try {
      const producto = await Producto.findByPk(id);
      if (!producto) {
        throw new Error('Producto no encontrado');
      }
      return producto;
    } catch (error) {
      throw new Error(`Error al obtener el producto con ID ${id}: ${error.message}`);
    }
  }

  async create(productoData) {
    try {
      return await Producto.create(productoData);
    } catch (error) {
      throw new Error(`Error al crear el producto: ${error.message}`);
    }
  }

  async update(id, productoData) {
    try {
      const producto = await this.findById(id);
      return await producto.update(productoData);
    } catch (error) {
      throw new Error(`Error al actualizar el producto con ID ${id}: ${error.message}`);
    }
  }

  async delete(id) {
    try {
      const producto = await this.findById(id);
      await producto.destroy();
      return { message: 'Producto eliminado correctamente' };
    } catch (error) {
      throw new Error(`Error al eliminar el producto con ID ${id}: ${error.message}`);
    }
  }

  async findByName(nombre) {
    try {
      return await Producto.findOne({
        where: {
          nombre: nombre
        }
      });
    } catch (error) {
      throw new Error(`Error al buscar producto por nombre: ${error.message}`);
    }
  }

  async findLowStock(minQuantity = 5) {
    try {
      return await Producto.findAll({
        where: {
          cantidad: {
            [Sequelize.Op.lt]: minQuantity
          }
        },
        order: [['cantidad', 'ASC']]
      });
    } catch (error) {
      throw new Error(`Error al obtener productos con stock bajo: ${error.message}`);
    }
  }

  async findByInsumo(insumoId) {
    try {
      return await Producto.findAll({
        where: {
          insumos_ids: {
            [Sequelize.Op.contains]: [insumoId]
          }
        }
      });
    } catch (error) {
      throw new Error(`Error al buscar productos por insumo: ${error.message}`);
    }
  }

  async updateStock(id, quantity, operation = 'add') {
    try {
      const producto = await this.findById(id);
      let newQuantity;
      
      if (operation === 'add') {
        newQuantity = producto.cantidad + quantity;
      } else if (operation === 'subtract') {
        newQuantity = producto.cantidad - quantity;
        if (newQuantity < 0) {
          throw new Error('No hay suficiente stock disponible');
        }
      } else {
        throw new Error('Operación no válida. Use "add" o "subtract"');
      }

      return await producto.update({ cantidad: newQuantity });
    } catch (error) {
      throw new Error(`Error al actualizar stock del producto: ${error.message}`);
    }
  }
}
