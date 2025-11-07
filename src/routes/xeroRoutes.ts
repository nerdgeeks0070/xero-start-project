import { Router } from 'express';
import { getToken, xeroCallback } from '../controllers/xeroController';

const router = Router();

router.get('/token', getToken);
router.get('/callback', xeroCallback);

export default router;