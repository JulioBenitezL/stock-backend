import { ProductoRepository } from '../repositories/productoRepository.js';
import { CreateProductoDto, UpdateProductoDto, ProductoResponseDto } from '../dtos/productoDTO.js';
import { IProductoService } from '../interfaces/productoInterface.js';

export class ProductoService extends IProductoService {
  constructor() {
    super();
    this.productoRepository = new ProductoRepository();
  }

  async getAllProductos() {
    try {
      const productos = await this.productoRepository.findAll();
      return productos.map(producto => new ProductoResponseDto(producto));
    } catch (error) {
      throw new Error(`Error en el servicio al obtener productos: ${error.message}`);
    }
  }

  async getProductoById(id) {
    try {
      const producto = await this.productoRepository.findById(id);
      return new ProductoResponseDto(producto);
    } catch (error) {
      throw new Error(`Error en el servicio al obtener producto: ${error.message}`);
    }
  }

  async createProducto(productoData) {
    try {
      // Validar datos
      const validation = CreateProductoDto.validate(productoData);
      if (!validation.isValid) {
        throw new Error(`Datos inválidos: ${validation.errors.join(', ')}`);
      }

      // Verificar si ya existe un producto con el mismo nombre
      const existingProducto = await this.productoRepository.findByName(productoData.nombre);
      if (existingProducto) {
        throw new Error('Ya existe un producto con ese nombre');
      }

      const createDto = new CreateProductoDto(productoData);
      const newProducto = await this.productoRepository.create(createDto);
      return new ProductoResponseDto(newProducto);
    } catch (error) {
      throw new Error(`Error en el servicio al crear producto: ${error.message}`);
    }
  }

  async updateProducto(id, productoData) {
    try {
      // Validar datos
      const validation = UpdateProductoDto.validate(productoData);
      if (!validation.isValid) {
        throw new Error(`Datos inválidos: ${validation.errors.join(', ')}`);
      }

      // Verificar si se está actualizando el nombre y ya existe otro producto con ese nombre
      if (productoData.nombre) {
        const existingProducto = await this.productoRepository.findByName(productoData.nombre);
        if (existingProducto && existingProducto.id !== parseInt(id)) {
          throw new Error('Ya existe otro producto con ese nombre');
        }
      }

      const updateDto = new UpdateProductoDto(productoData);
      const updatedProducto = await this.productoRepository.update(id, updateDto);
      return new ProductoResponseDto(updatedProducto);
    } catch (error) {
      throw new Error(`Error en el servicio al actualizar producto: ${error.message}`);
    }
  }

  async deleteProducto(id) {
    try {
      return await this.productoRepository.delete(id);
    } catch (error) {
      throw new Error(`Error en el servicio al eliminar producto: ${error.message}`);
    }
  }

  async getProductosWithLowStock(minQuantity = 5) {
    try {
      const productos = await this.productoRepository.findLowStock(minQuantity);
      return productos.map(producto => new ProductoResponseDto(producto));
    } catch (error) {
      throw new Error(`Error en el servicio al obtener productos con stock bajo: ${error.message}`);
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

      const updatedProducto = await this.productoRepository.updateStock(id, quantity, operation);
      return new ProductoResponseDto(updatedProducto);
    } catch (error) {
      throw new Error(`Error en el servicio al actualizar stock: ${error.message}`);
    }
  }

  async getProductosByInsumo(insumoId) {
    try {
      const productos = await this.productoRepository.findByInsumo(insumoId);
      return productos.map(producto => new ProductoResponseDto(producto));
    } catch (error) {
      throw new Error(`Error en el servicio al obtener productos por insumo: ${error.message}`);
    }
  }
}
