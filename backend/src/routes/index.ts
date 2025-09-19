import { Router } from 'express';
import todoRoutes from './todoRoutes';

const router = Router();

// API routes
router.use('/todos', todoRoutes);

export default router;

