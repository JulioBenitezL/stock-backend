/**
 * Interface para el repositorio de Productos
 */
export class IProductoRepository {
  async findAll() {
    throw new Error('Method findAll must be implemented');
  }

  async findById(id) {
    throw new Error('Method findById must be implemented');
  }

  async create(productoData) {
    throw new Error('Method create must be implemented');
  }

  async update(id, productoData) {
    throw new Error('Method update must be implemented');
  }

  async delete(id) {
    throw new Error('Method delete must be implemented');
  }

  async findByName(nombre) {
    throw new Error('Method findByName must be implemented');
  }

  async findLowStock(minQuantity = 5) {
    throw new Error('Method findLowStock must be implemented');
  }

  async findByInsumo(insumoId) {
    throw new Error('Method findByInsumo must be implemented');
  }
}

/**
 * Interface para el servicio de Productos
 */
export class IProductoService {
  async getAllProductos() {
    throw new Error('Method getAllProductos must be implemented');
  }

  async getProductoById(id) {
    throw new Error('Method getProductoById must be implemented');
  }

  async createProducto(productoData) {
    throw new Error('Method createProducto must be implemented');
  }

  async updateProducto(id, productoData) {
    throw new Error('Method updateProducto must be implemented');
  }

  async deleteProducto(id) {
    throw new Error('Method deleteProducto must be implemented');
  }

  async getProductosWithLowStock(minQuantity) {
    throw new Error('Method getProductosWithLowStock must be implemented');
  }

  async updateStock(id, quantity, operation = 'add') {
    throw new Error('Method updateStock must be implemented');
  }

  async getProductosByInsumo(insumoId) {
    throw new Error('Method getProductosByInsumo must be implemented');
  }
}
