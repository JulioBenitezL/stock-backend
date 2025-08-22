import insumoRoutes from './insumoRoutes.js';
import productoRoutes from './productoRoutes.js';
import ventaRoutes from './ventaRoutes.js';
import produccionRoutes from './produccionRoutes.js';
import { createRouter } from '../utils/createRouter.js';


const router = createRouter();

router.use('/insumos', insumoRoutes);
router.use('/productos', productoRoutes);       
router.use('/ventas', ventaRoutes);
router.use('/producciones', produccionRoutes);


export default router;
