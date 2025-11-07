import { Router } from 'express';
import healthRoutes from './healthRoutes';
import xeroRoutes from './xeroRoutes';

const router = Router();

router.use('/xero', xeroRoutes);
router.use('/health', healthRoutes);

export default router;