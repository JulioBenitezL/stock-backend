import { createRouter } from '../utils/createRouter.js';
import { ProductoController } from '../controllers/productoController.js';

const router = createRouter();
const productoController = new ProductoController();

// Bind methods to preserve 'this' context
const bindMethods = (controller) => {
  const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(controller))
    .filter(name => name !== 'constructor' && typeof controller[name] === 'function');
  
  methods.forEach(method => {
    controller[method] = controller[method].bind(controller);
  });
  
  return controller;
};

const boundController = bindMethods(productoController);

// Rutas para productos
router.get('/', boundController.getAllProductos);
router.get('/stock/low', boundController.getProductosWithLowStock);  // Debe ir antes de /:id
router.get('/insumo/:insumoId', boundController.getProductosByInsumo);  // Debe ir antes de /:id
router.get('/:id', boundController.getProductoById);
router.post('/', boundController.createProducto);
router.put('/:id', boundController.updateProducto);
router.delete('/:id', boundController.deleteProducto);
router.patch('/:id/stock', boundController.updateStock);

export default router;
