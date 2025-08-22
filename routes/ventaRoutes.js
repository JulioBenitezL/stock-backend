import { createRouter } from '../utils/createRouter.js';
import { VentaController } from '../controllers/ventaController.js';

const router = createRouter();
const ventaController = new VentaController();

// Bind methods to preserve 'this' context
const bindMethods = (controller) => {
  const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(controller))
    .filter(name => name !== 'constructor' && typeof controller[name] === 'function');
  
  methods.forEach(method => {
    controller[method] = controller[method].bind(controller);
  });
  
  return controller;
};

const boundController = bindMethods(ventaController);

// Rutas para ventas
router.get('/', boundController.getAllVentas);
router.get('/reportes', boundController.getSalesReport);  // Debe ir antes de /:id
router.get('/ingresos', boundController.getTotalRevenue);  // Debe ir antes de /:id
router.get('/fecha', boundController.getVentasByDateRange);  // Debe ir antes de /:id
router.get('/producto/:productoId', boundController.getVentasByProducto);  // Debe ir antes de /:id
router.get('/:id', boundController.getVentaById);
router.post('/', boundController.createVenta);
router.put('/:id', boundController.updateVenta);
router.delete('/:id', boundController.deleteVenta);

export default router;
