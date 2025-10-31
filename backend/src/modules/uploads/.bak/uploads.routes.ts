import { Router } from 'express';
import { uploadDocument, getDocument, deleteDocument } from './uploads.controller';
import { authenticateToken } from '../../middlewares/auth';
import { uploadSingle } from '../../middlewares/upload';

const router = Router();

router.use(authenticateToken);

router.post('/', uploadSingle('file'), uploadDocument);
router.get('/:id', getDocument);
router.delete('/:id', deleteDocument);

export default router;
