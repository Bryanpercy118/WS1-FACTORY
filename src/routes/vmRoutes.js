import { Router } from 'express';
import { provisionVM } from '../controllers/vmController.js';

const router = Router();
router.post('/', provisionVM);

export default router;
