import { ProductoService } from '../services/productoService.js';

export class ProductoController {
  constructor() {
    this.productoService = new ProductoService();
  }

  // GET /api/productos
  async getAllProductos(req, res) {
    try {
      const productos = await this.productoService.getAllProductos();
      res.status(200).json({
        success: true,
        data: productos,
        message: 'Productos obtenidos correctamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // GET /api/productos/:id
  async getProductoById(req, res) {
    try {
      const { id } = req.params;
      const producto = await this.productoService.getProductoById(id);
      res.status(200).json({
        success: true,
        data: producto,
        message: 'Producto obtenido correctamente'
      });
    } catch (error) {
      const statusCode = error.message.includes('no encontrado') ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message
      });
    }
  }

  // POST /api/productos
  async createProducto(req, res) {
    try {
      const producto = await this.productoService.createProducto(req.body);
      res.status(201).json({
        success: true,
        data: producto,
        message: 'Producto creado correctamente'
      });
    } catch (error) {
      const statusCode = error.message.includes('Datos inválidos') || 
                        error.message.includes('Ya existe') ? 400 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message
      });
    }
  }

  // PUT /api/productos/:id
  async updateProducto(req, res) {
    try {
      const { id } = req.params;
      const producto = await this.productoService.updateProducto(id, req.body);
      res.status(200).json({
        success: true,
        data: producto,
        message: 'Producto actualizado correctamente'
      });
    } catch (error) {
      let statusCode = 500;
      if (error.message.includes('no encontrado')) statusCode = 404;
      if (error.message.includes('Datos inválidos') || error.message.includes('Ya existe')) statusCode = 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message
      });
    }
  }

  // DELETE /api/productos/:id
  async deleteProducto(req, res) {
    try {
      const { id } = req.params;
      const result = await this.productoService.deleteProducto(id);
      res.status(200).json({
        success: true,
        data: result,
        message: 'Producto eliminado correctamente'
      });
    } catch (error) {
      const statusCode = error.message.includes('no encontrado') ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message
      });
    }
  }

  // GET /api/productos/stock/low?min=5
  async getProductosWithLowStock(req, res) {
    try {
      const minQuantity = parseInt(req.query.min) || 5;
      const productos = await this.productoService.getProductosWithLowStock(minQuantity);
      res.status(200).json({
        success: true,
        data: productos,
        message: `Productos con stock menor a ${minQuantity} obtenidos correctamente`
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // PATCH /api/productos/:id/stock
  async updateStock(req, res) {
    try {
      const { id } = req.params;
      const { quantity, operation = 'add' } = req.body;

      if (!quantity) {
        return res.status(400).json({
          success: false,
          message: 'La cantidad es requerida'
        });
      }

      const producto = await this.productoService.updateStock(id, quantity, operation);
      res.status(200).json({
        success: true,
        data: producto,
        message: `Stock ${operation === 'add' ? 'agregado' : 'reducido'} correctamente`
      });
    } catch (error) {
      let statusCode = 500;
      if (error.message.includes('no encontrado')) statusCode = 404;
      if (error.message.includes('suficiente stock') || 
          error.message.includes('número positivo') ||
          error.message.includes('operación debe ser')) statusCode = 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message
      });
    }
  }

  // GET /api/productos/insumo/:insumoId
  async getProductosByInsumo(req, res) {
    try {
      const { insumoId } = req.params;
      const productos = await this.productoService.getProductosByInsumo(parseInt(insumoId));
      res.status(200).json({
        success: true,
        data: productos,
        message: 'Productos que utilizan el insumo obtenidos correctamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
}
