import { InsumoService } from '../services/insumoService.js';

export class InsumoController {
  constructor() {
    this.insumoService = new InsumoService();
  }

  // GET /api/insumos
  async getAllInsumos(req, res) {
    try {
      const insumos = await this.insumoService.getAllInsumos();
      res.status(200).json({
        success: true,
        data: insumos,
        message: 'Insumos obtenidos correctamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // GET /api/insumos/:id
  async getInsumoById(req, res) {
    try {
      const { id } = req.params;
      const insumo = await this.insumoService.getInsumoById(id);
      res.status(200).json({
        success: true,
        data: insumo,
        message: 'Insumo obtenido correctamente'
      });
    } catch (error) {
      const statusCode = error.message.includes('no encontrado') ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message
      });
    }
  }

  // POST /api/insumos
  async createInsumo(req, res) {
    try {
      const insumo = await this.insumoService.createInsumo(req.body);
      res.status(201).json({
        success: true,
        data: insumo,
        message: 'Insumo creado correctamente'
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

  // PUT /api/insumos/:id
  async updateInsumo(req, res) {
    try {
      const { id } = req.params;
      const insumo = await this.insumoService.updateInsumo(id, req.body);
      res.status(200).json({
        success: true,
        data: insumo,
        message: 'Insumo actualizado correctamente'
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

  // DELETE /api/insumos/:id
  async deleteInsumo(req, res) {
    try {
      const { id } = req.params;
      const result = await this.insumoService.deleteInsumo(id);
      res.status(200).json({
        success: true,
        data: result,
        message: 'Insumo eliminado correctamente'
      });
    } catch (error) {
      const statusCode = error.message.includes('no encontrado') ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message
      });
    }
  }

  // GET /api/insumos/stock/low?min=5
  async getInsumosWithLowStock(req, res) {
    try {
      const minQuantity = parseInt(req.query.min) || 5;
      const insumos = await this.insumoService.getInsumosWithLowStock(minQuantity);
      res.status(200).json({
        success: true,
        data: insumos,
        message: `Insumos con stock menor a ${minQuantity} obtenidos correctamente`
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // PATCH /api/insumos/:id/stock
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

      const insumo = await this.insumoService.updateStock(id, quantity, operation);
      res.status(200).json({
        success: true,
        data: insumo,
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
}
