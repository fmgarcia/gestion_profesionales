import { Router } from 'express';
import { listProfessionals, getProfessionalById, createProfessional, updateProfessional, deleteProfessional } from './professionals.controller';
import { authenticateToken } from '../../middlewares/auth';
import { requireRole } from '../../middlewares/rbac';
import { validateBody, validateParams, validateQuery } from '../../middlewares/validation';
import { createProfessionalSchema, updateProfessionalSchema, professionalIdSchema, listProfessionalsQuerySchema } from './professionals.schema';

const router = Router();

router.use(authenticateToken);

router.get('/', validateQuery(listProfessionalsQuerySchema), listProfessionals);
router.get('/:id', validateParams(professionalIdSchema), getProfessionalById);
router.post('/', requireRole('admin'), validateBody(createProfessionalSchema), createProfessional);
router.put('/:id', requireRole('admin'), validateParams(professionalIdSchema), validateBody(updateProfessionalSchema), updateProfessional);
router.delete('/:id', requireRole('admin'), validateParams(professionalIdSchema), deleteProfessional);

export default router;
