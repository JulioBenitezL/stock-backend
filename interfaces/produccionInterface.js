/**
 * Interface para el repositorio de Producciones
 */
export class IProduccionRepository {
  async findAll() {
    throw new Error('Method findAll must be implemented');
  }

  async findById(id) {
    throw new Error('Method findById must be implemented');
  }

  async create(produccionData) {
    throw new Error('Method create must be implemented');
  }

  async update(id, produccionData) {
    throw new Error('Method update must be implemented');
  }

  async delete(id) {
    throw new Error('Method delete must be implemented');
  }

  async findByProducto(productoId) {
    throw new Error('Method findByProducto must be implemented');
  }

  async findByDateRange(startDate, endDate) {
    throw new Error('Method findByDateRange must be implemented');
  }

  async getTotalProductionByProduct(productoId) {
    throw new Error('Method getTotalProductionByProduct must be implemented');
  }

  async getProductionReport(startDate, endDate) {
    throw new Error('Method getProductionReport must be implemented');
  }
}

/**
 * Interface para el servicio de Producciones
 */
export class IProduccionService {
  async getAllProducciones() {
    throw new Error('Method getAllProducciones must be implemented');
  }

  async getProduccionById(id) {
    throw new Error('Method getProduccionById must be implemented');
  }

  async createProduccion(produccionData) {
    throw new Error('Method createProduccion must be implemented');
  }

  async updateProduccion(id, produccionData) {
    throw new Error('Method updateProduccion must be implemented');
  }

  async deleteProduccion(id) {
    throw new Error('Method deleteProduccion must be implemented');
  }

  async getProduccionesByProducto(productoId) {
    throw new Error('Method getProduccionesByProducto must be implemented');
  }

  async getProduccionesByDateRange(startDate, endDate) {
    throw new Error('Method getProduccionesByDateRange must be implemented');
  }

  async getProductionReport(startDate, endDate) {
    throw new Error('Method getProductionReport must be implemented');
  }

  async getTotalProduction(startDate, endDate) {
    throw new Error('Method getTotalProduction must be implemented');
  }
}
