import { Router } from 'express';
import { listJobs, getJobById, createJob, updateJob, deleteJob } from './jobs.controller';
import { authenticateToken } from '../../middlewares/auth';
import { requireRole } from '../../middlewares/rbac';
import { validateBody, validateParams, validateQuery } from '../../middlewares/validation';
import { createJobSchema, updateJobSchema, jobIdSchema, listJobsQuerySchema } from './jobs.schema';

const router = Router();

router.use(authenticateToken);

router.get('/', validateQuery(listJobsQuerySchema), listJobs);
router.get('/:id', validateParams(jobIdSchema), getJobById);
router.post('/', validateBody(createJobSchema), createJob);
router.put('/:id', validateParams(jobIdSchema), validateBody(updateJobSchema), updateJob);
router.delete('/:id', requireRole('admin'), validateParams(jobIdSchema), deleteJob);

export default router;
