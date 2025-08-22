import { createRouter } from '../utils/createRouter.js';
import { ProduccionController } from '../controllers/produccionController.js';

const router = createRouter();
const produccionController = new ProduccionController();

// Bind methods to preserve 'this' context
const bindMethods = (controller) => {
  const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(controller))
    .filter(name => name !== 'constructor' && typeof controller[name] === 'function');
  
  methods.forEach(method => {
    controller[method] = controller[method].bind(controller);
  });
  
  return controller;
};

const boundController = bindMethods(produccionController);

// Rutas para producciones
router.get('/', boundController.getAllProducciones);
router.get('/reportes', boundController.getProductionReport);  // Debe ir antes de /:id
router.get('/total', boundController.getTotalProduction);  // Debe ir antes de /:id
router.get('/fecha', boundController.getProduccionesByDateRange);  // Debe ir antes de /:id
router.get('/producto/:productoId', boundController.getProduccionesByProducto);  // Debe ir antes de /:id
router.get('/:id', boundController.getProduccionById);
router.post('/', boundController.createProduccion);
router.put('/:id', boundController.updateProduccion);
router.delete('/:id', boundController.deleteProduccion);

export default router;
