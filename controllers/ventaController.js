import { VentaService } from '../services/ventaService.js';

export class VentaController {
  constructor() {
    this.ventaService = new VentaService();
  }

  // GET /api/ventas
  async getAllVentas(req, res) {
    try {
      const ventas = await this.ventaService.getAllVentas();
      res.status(200).json({
        success: true,
        data: ventas,
        message: 'Ventas obtenidas correctamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // GET /api/ventas/:id
  async getVentaById(req, res) {
    try {
      const { id } = req.params;
      const venta = await this.ventaService.getVentaById(id);
      res.status(200).json({
        success: true,
        data: venta,
        message: 'Venta obtenida correctamente'
      });
    } catch (error) {
      const statusCode = error.message.includes('no encontrada') ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message
      });
    }
  }

  // POST /api/ventas
  async createVenta(req, res) {
    try {
      const venta = await this.ventaService.createVenta(req.body);
      res.status(201).json({
        success: true,
        data: venta,
        message: 'Venta creada correctamente'
      });
    } catch (error) {
      let statusCode = 500;
      if (error.message.includes('Datos inválidos') || 
          error.message.includes('no existe') ||
          error.message.includes('suficiente stock')) statusCode = 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message
      });
    }
  }

  // PUT /api/ventas/:id
  async updateVenta(req, res) {
    try {
      const { id } = req.params;
      const venta = await this.ventaService.updateVenta(id, req.body);
      res.status(200).json({
        success: true,
        data: venta,
        message: 'Venta actualizada correctamente'
      });
    } catch (error) {
      let statusCode = 500;
      if (error.message.includes('no encontrada')) statusCode = 404;
      if (error.message.includes('Datos inválidos') || 
          error.message.includes('no existe') ||
          error.message.includes('suficiente stock')) statusCode = 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message
      });
    }
  }

  // DELETE /api/ventas/:id
  async deleteVenta(req, res) {
    try {
      const { id } = req.params;
      const result = await this.ventaService.deleteVenta(id);
      res.status(200).json({
        success: true,
        data: result,
        message: 'Venta eliminada correctamente'
      });
    } catch (error) {
      const statusCode = error.message.includes('no encontrada') ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        message: error.message
      });
    }
  }

  // GET /api/ventas/producto/:productoId
  async getVentasByProducto(req, res) {
    try {
      const { productoId } = req.params;
      const ventas = await this.ventaService.getVentasByProducto(parseInt(productoId));
      res.status(200).json({
        success: true,
        data: ventas,
        message: 'Ventas del producto obtenidas correctamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // GET /api/ventas/fecha?start=2023-01-01&end=2023-12-31
  async getVentasByDateRange(req, res) {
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

      const ventas = await this.ventaService.getVentasByDateRange(startDate, endDate);
      res.status(200).json({
        success: true,
        data: ventas,
        message: 'Ventas por rango de fechas obtenidas correctamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // GET /api/ventas/reportes?start=2023-01-01&end=2023-12-31
  async getSalesReport(req, res) {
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

      const report = await this.ventaService.getSalesReport(startDate, endDate);
      res.status(200).json({
        success: true,
        data: report,
        message: 'Reporte de ventas generado correctamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // GET /api/ventas/ingresos?start=2023-01-01&end=2023-12-31
  async getTotalRevenue(req, res) {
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

      const revenue = await this.ventaService.getTotalRevenue(startDate, endDate);
      res.status(200).json({
        success: true,
        data: revenue,
        message: 'Ingresos totales calculados correctamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
}
