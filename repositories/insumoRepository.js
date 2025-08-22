import { Insumo, Sequelize } from '../models/index.js';
import { IInsumoRepository } from '../interfaces/insumoInterface.js';

export class InsumoRepository extends IInsumoRepository {
  async findAll() {
    try {
      return await Insumo.findAll({
        order: [['id', 'ASC']]
      });
    } catch (error) {
      throw new Error(`Error al obtener todos los insumos: ${error.message}`);
    }
  }

  async findById(id) {
    try {
      const insumo = await Insumo.findByPk(id);
      if (!insumo) {
        throw new Error('Insumo no encontrado');
      }
      return insumo;
    } catch (error) {
      throw new Error(`Error al obtener el insumo con ID ${id}: ${error.message}`);
    }
  }

  async create(insumoData) {
    try {
      return await Insumo.create(insumoData);
    } catch (error) {
      throw new Error(`Error al crear el insumo: ${error.message}`);
    }
  }

  async update(id, insumoData) {
    try {
      const insumo = await this.findById(id);
      return await insumo.update(insumoData);
    } catch (error) {
      throw new Error(`Error al actualizar el insumo con ID ${id}: ${error.message}`);
    }
  }

  async delete(id) {
    try {
      const insumo = await this.findById(id);
      await insumo.destroy();
      return { message: 'Insumo eliminado correctamente' };
    } catch (error) {
      throw new Error(`Error al eliminar el insumo con ID ${id}: ${error.message}`);
    }
  }

  async findByName(nombre) {
    try {
      return await Insumo.findOne({
        where: {
          nombre: nombre
        }
      });
    } catch (error) {
      throw new Error(`Error al buscar insumo por nombre: ${error.message}`);
    }
  }

  async findLowStock(minQuantity = 5) {
    try {
      return await Insumo.findAll({
        where: {
          cantidad: {
            [Sequelize.Op.lt]: minQuantity
          }
        },
        order: [['cantidad', 'ASC']]
      });
    } catch (error) {
      throw new Error(`Error al obtener insumos con stock bajo: ${error.message}`);
    }
  }

  async updateStock(id, quantity, operation = 'add') {
    try {
      const insumo = await this.findById(id);
      let newQuantity;
      
      if (operation === 'add') {
        newQuantity = insumo.cantidad + quantity;
      } else if (operation === 'subtract') {
        newQuantity = insumo.cantidad - quantity;
        if (newQuantity < 0) {
          throw new Error('No hay suficiente stock disponible');
        }
      } else {
        throw new Error('Operación no válida. Use "add" o "subtract"');
      }

      return await insumo.update({ cantidad: newQuantity });
    } catch (error) {
      throw new Error(`Error al actualizar stock del insumo: ${error.message}`);
    }
  }
}
