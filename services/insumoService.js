import { InsumoRepository } from '../repositories/insumoRepository.js';
import { CreateInsumoDto, UpdateInsumoDto, InsumoResponseDto } from '../dtos/insumoDTO.js'
import { IInsumoService } from '../interfaces/insumoInterface.js';

export class InsumoService extends IInsumoService {
  constructor() {
    super();
    this.insumoRepository = new InsumoRepository();
  }

  async getAllInsumos() {
    try {
      const insumos = await this.insumoRepository.findAll();
      return insumos.map(insumo => new InsumoResponseDto(insumo));
    } catch (error) {
      throw new Error(`Error en el servicio al obtener insumos: ${error.message}`);
    }
  }

  async getInsumoById(id) {
    try {
      const insumo = await this.insumoRepository.findById(id);
      return new InsumoResponseDto(insumo);
    } catch (error) {
      throw new Error(`Error en el servicio al obtener insumo: ${error.message}`);
    }
  }

  async createInsumo(insumoData) {
    try {
      // Validar datos
      const validation = CreateInsumoDto.validate(insumoData);
      if (!validation.isValid) {
        throw new Error(`Datos inválidos: ${validation.errors.join(', ')}`);
      }

      // Verificar si ya existe un insumo con el mismo nombre
      const existingInsumo = await this.insumoRepository.findByName(insumoData.nombre);
      if (existingInsumo) {
        throw new Error('Ya existe un insumo con ese nombre');
      }

      const createDto = new CreateInsumoDto(insumoData);
      const newInsumo = await this.insumoRepository.create(createDto);
      return new InsumoResponseDto(newInsumo);
    } catch (error) {
      throw new Error(`Error en el servicio al crear insumo: ${error.message}`);
    }
  }

  async updateInsumo(id, insumoData) {
    try {
      // Validar datos
      const validation = UpdateInsumoDto.validate(insumoData);
      if (!validation.isValid) {
        throw new Error(`Datos inválidos: ${validation.errors.join(', ')}`);
      }

      // Verificar si se está actualizando el nombre y ya existe otro insumo con ese nombre
      if (insumoData.nombre) {
        const existingInsumo = await this.insumoRepository.findByName(insumoData.nombre);
        if (existingInsumo && existingInsumo.id !== parseInt(id)) {
          throw new Error('Ya existe otro insumo con ese nombre');
        }
      }

      const updateDto = new UpdateInsumoDto(insumoData);
      const updatedInsumo = await this.insumoRepository.update(id, updateDto);
      return new InsumoResponseDto(updatedInsumo);
    } catch (error) {
      throw new Error(`Error en el servicio al actualizar insumo: ${error.message}`);
    }
  }

  async deleteInsumo(id) {
    try {
      return await this.insumoRepository.delete(id);
    } catch (error) {
      throw new Error(`Error en el servicio al eliminar insumo: ${error.message}`);
    }
  }

  async getInsumosWithLowStock(minQuantity = 5) {
    try {
      const insumos = await this.insumoRepository.findLowStock(minQuantity);
      return insumos.map(insumo => new InsumoResponseDto(insumo));
    } catch (error) {
      throw new Error(`Error en el servicio al obtener insumos con stock bajo: ${error.message}`);
    }
  }

  async updateStock(id, quantity, operation = 'add') {
    try {
      if (typeof quantity !== 'number' || quantity <= 0) {
        throw new Error('La cantidad debe ser un número positivo');
      }

      if (!['add', 'subtract'].includes(operation)) {
        throw new Error('La operación debe ser "add" o "subtract"');
      }

      const updatedInsumo = await this.insumoRepository.updateStock(id, quantity, operation);
      return new InsumoResponseDto(updatedInsumo);
    } catch (error) {
      throw new Error(`Error en el servicio al actualizar stock: ${error.message}`);
    }
  }
}
