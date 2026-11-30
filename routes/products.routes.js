import { Router } from 'express';
import { productsController } from '../controllers/products.controller.js';
import { authenticateToken } from '../middlewares/auth.middleware.js';

const router = Router();

router.use(authenticateToken);

router.get('/', productsController.getAll);
router.get('/:id', productsController.getById);
router.post('/create', productsController.create);
router.put('/:id', productsController.update);
router.delete('/:id', productsController.delete);

export default router;