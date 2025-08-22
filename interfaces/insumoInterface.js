/**
 * Interface para el repositorio de Insumos
 */
export class IInsumoRepository {
  async findAll() {
    throw new Error('Method findAll must be implemented');
  }

  async findById(id) {
    throw new Error('Method findById must be implemented');
  }

  async create(insumoData) {
    throw new Error('Method create must be implemented');
  }

  async update(id, insumoData) {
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
}

/**
 * Interface para el servicio de Insumos
 */
export class IInsumoService {
  async getAllInsumos() {
    throw new Error('Method getAllInsumos must be implemented');
  }

  async getInsumoById(id) {
    throw new Error('Method getInsumoById must be implemented');
  }

  async createInsumo(insumoData) {
    throw new Error('Method createInsumo must be implemented');
  }

  async updateInsumo(id, insumoData) {
    throw new Error('Method updateInsumo must be implemented');
  }

  async deleteInsumo(id) {
    throw new Error('Method deleteInsumo must be implemented');
  }

  async getInsumosWithLowStock(minQuantity) {
    throw new Error('Method getInsumosWithLowStock must be implemented');
  }

  async updateStock(id, quantity, operation = 'add') {
    throw new Error('Method updateStock must be implemented');
  }
}
