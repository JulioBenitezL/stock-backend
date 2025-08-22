/**
 * Interface para el repositorio de Ventas
 */
export class IVentaRepository {
  async findAll() {
    throw new Error('Method findAll must be implemented');
  }

  async findById(id) {
    throw new Error('Method findById must be implemented');
  }

  async create(ventaData) {
    throw new Error('Method create must be implemented');
  }

  async update(id, ventaData) {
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

  async getTotalSalesByProduct(productoId) {
    throw new Error('Method getTotalSalesByProduct must be implemented');
  }

  async getSalesReport(startDate, endDate) {
    throw new Error('Method getSalesReport must be implemented');
  }
}

/**
 * Interface para el servicio de Ventas
 */
export class IVentaService {
  async getAllVentas() {
    throw new Error('Method getAllVentas must be implemented');
  }

  async getVentaById(id) {
    throw new Error('Method getVentaById must be implemented');
  }

  async createVenta(ventaData) {
    throw new Error('Method createVenta must be implemented');
  }

  async updateVenta(id, ventaData) {
    throw new Error('Method updateVenta must be implemented');
  }

  async deleteVenta(id) {
    throw new Error('Method deleteVenta must be implemented');
  }

  async getVentasByProducto(productoId) {
    throw new Error('Method getVentasByProducto must be implemented');
  }

  async getVentasByDateRange(startDate, endDate) {
    throw new Error('Method getVentasByDateRange must be implemented');
  }

  async getSalesReport(startDate, endDate) {
    throw new Error('Method getSalesReport must be implemented');
  }

  async getTotalRevenue(startDate, endDate) {
    throw new Error('Method getTotalRevenue must be implemented');
  }
}
