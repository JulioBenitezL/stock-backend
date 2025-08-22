import { ProduccionService } from '../services/produccionService.js';

export class ProduccionController {
  constructor() {
    this.produccionService = new ProduccionService();
  }

  // GET /api/producciones
  async getAllProducciones(req, res) {
    try {
      const producciones = await this.produccionService.getAllProducciones();
      res.status(200).json({
        success: true,
        data: producciones,
        message: 'Producciones obtenidas correctamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // GET /api/producciones/:id
  async getProduccionById(req, res) {
    try {
      const { id } = req.params;
      const produccion = await this.produccionService.getProduccionById(id);
      res.status(200).json({
        success: true,
        data: produccion,
        message: 'Producción obtenida correctamente'
      });
    } catch (error) {
      const statusCode = error.message.includes('no encontrada') ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message
      });
    }
  }

  // POST /api/producciones
  async createProduccion(req, res) {
    try {
      const produccion = await this.produccionService.createProduccion(req.body);
      res.status(201).json({
        success: true,
        data: produccion,
        message: 'Producción creada correctamente'
      });
    } catch (error) {
      let statusCode = 500;
      if (error.message.includes('Datos inválidos') || 
          error.message.includes('no existe')) statusCode = 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message
      });
    }
  }

  // PUT /api/producciones/:id
  async updateProduccion(req, res) {
    try {
      const { id } = req.params;
      const produccion = await this.produccionService.updateProduccion(id, req.body);
      res.status(200).json({
        success: true,
        data: produccion,
        message: 'Producción actualizada correctamente'
      });
    } catch (error) {
      let statusCode = 500;
      if (error.message.includes('no encontrada')) statusCode = 404;
      if (error.message.includes('Datos inválidos') || 
          error.message.includes('no existe')) statusCode = 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message
      });
    }
  }

  // DELETE /api/producciones/:id
  async deleteProduccion(req, res) {
    try {
      const { id } = req.params;
      const result = await this.produccionService.deleteProduccion(id);
      res.status(200).json({
        success: true,
        data: result,
        message: 'Producción eliminada correctamente'
      });
    } catch (error) {
      const statusCode = error.message.includes('no encontrada') ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message
      });
    }
  }

  // GET /api/producciones/producto/:productoId
  async getProduccionesByProducto(req, res) {
    try {
      const { productoId } = req.params;
      const producciones = await this.produccionService.getProduccionesByProducto(parseInt(productoId));
      res.status(200).json({
        success: true,
        data: producciones,
        message: 'Producciones del producto obtenidas correctamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // GET /api/producciones/fecha?start=2023-01-01&end=2023-12-31
  async getProduccionesByDateRange(req, res) {
    try {
      const { start, end } = req.query;

      if (!start || !end) {
        return res.status(400).json({
          success: false,
          message: 'Las fechas de inicio y fin son requeridas'
        });
      }

      const startDate = new Date(start);
      const endDate = new Date(end);

      if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
        return res.status(400).json({
          success: false,
          message: 'Las fechas deben tener un formato válido'
        });
      }

      const producciones = await this.produccionService.getProduccionesByDateRange(startDate, endDate);
      res.status(200).json({
        success: true,
        data: producciones,
        message: 'Producciones por rango de fechas obtenidas correctamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // GET /api/producciones/reportes?start=2023-01-01&end=2023-12-31
  async getProductionReport(req, res) {
    try {
      const { start, end } = req.query;

      if (!start || !end) {
        return res.status(400).json({
          success: false,
          message: 'Las fechas de inicio y fin son requeridas'
        });
      }

      const startDate = new Date(start);
      const endDate = new Date(end);

      if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
        return res.status(400).json({
          success: false,
          message: 'Las fechas deben tener un formato válido'
        });
      }

      const report = await this.produccionService.getProductionReport(startDate, endDate);
      res.status(200).json({
        success: true,
        data: report,
        message: 'Reporte de producción generado correctamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // GET /api/producciones/total?start=2023-01-01&end=2023-12-31
  async getTotalProduction(req, res) {
    try {
      const { start, end } = req.query;

      if (!start || !end) {
        return res.status(400).json({
          success: false,
          message: 'Las fechas de inicio y fin son requeridas'
        });
      }

      const startDate = new Date(start);
      const endDate = new Date(end);

      if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
        return res.status(400).json({
          success: false,
          message: 'Las fechas deben tener un formato válido'
        });
      }

      const totalProduction = await this.produccionService.getTotalProduction(startDate, endDate);
      res.status(200).json({
        success: true,
        data: totalProduction,
        message: 'Producción total calculada correctamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
}
