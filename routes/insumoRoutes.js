import { createRouter } from '../utils/createRouter.js';
import { InsumoController } from '../controllers/insumoController.js';

const router = createRouter();
const insumoController = new InsumoController();

// Bind methods to preserve 'this' context
const bindMethods = (controller) => {
  const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(controller))
    .filter(name => name !== 'constructor' && typeof controller[name] === 'function');
  
  methods.forEach(method => {
    controller[method] = controller[method].bind(controller);
  });
  
  return controller;
};

const boundController = bindMethods(insumoController);

// Rutas para insumos
router.get('/', boundController.getAllInsumos);
router.get('/stock/low', boundController.getInsumosWithLowStock);  // Debe ir antes de /:id
router.get('/:id', boundController.getInsumoById);
router.post('/', boundController.createInsumo);
router.put('/:id', boundController.updateInsumo);
router.delete('/:id', boundController.deleteInsumo);
router.patch('/:id/stock', boundController.updateStock);

export default router;
