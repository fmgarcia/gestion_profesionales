import { Router } from 'express';
import { listProfessions, getProfessionById, createProfession, updateProfession, deleteProfession } from './professions.controller';
import { authenticateToken } from '../../middlewares/auth';
import { requireRole } from '../../middlewares/rbac';
import { validateBody, validateParams, validateQuery } from '../../middlewares/validation';
import { createProfessionSchema, updateProfessionSchema, professionIdSchema, listProfessionsQuerySchema } from './professions.schema';

const router = Router();

router.use(authenticateToken);

router.get('/', validateQuery(listProfessionsQuerySchema), listProfessions);
router.get('/:id', validateParams(professionIdSchema), getProfessionById);
router.post('/', requireRole('admin'), validateBody(createProfessionSchema), createProfession);
router.put('/:id', requireRole('admin'), validateParams(professionIdSchema), validateBody(updateProfessionSchema), updateProfession);
router.delete('/:id', requireRole('admin'), validateParams(professionIdSchema), deleteProfession);

export default router;
