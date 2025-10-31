import { z } from 'zod';

export const createJobSchema = z.object({
  title: z.string().min(5),
  description: z.string().min(20),
  professionalId: z.string().regex(/^\d+$/).transform(val => BigInt(val)),
  location: z.string(),
  startDate: z.string().datetime(),
  endDate: z.string().datetime().optional(),
  budget: z.number().positive().optional(),
  status: z.enum(['pending', 'in_progress', 'completed', 'cancelled']).optional(),
});

export const updateJobSchema = z.object({
  title: z.string().min(5).optional(),
  description: z.string().min(20).optional(),
  location: z.string().optional(),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  budget: z.number().positive().optional(),
  status: z.enum(['pending', 'in_progress', 'completed', 'cancelled']).optional(),
});

export const jobIdSchema = z.object({
  id: z.string().regex(/^\d+$/, 'ID inválido'),
});

export const listJobsQuerySchema = z.object({
  page: z.string().regex(/^\d+$/).transform(Number).optional(),
  limit: z.string().regex(/^\d+$/).transform(Number).optional(),
  status: z.enum(['pending', 'in_progress', 'completed', 'cancelled']).optional(),
  professionalId: z.string().regex(/^\d+$/).transform(val => BigInt(val)).optional(),
  userId: z.string().regex(/^\d+$/).transform(val => BigInt(val)).optional(),
});

export type CreateJobDto = z.infer<typeof createJobSchema>;
export type UpdateJobDto = z.infer<typeof updateJobSchema>;
export type JobIdParam = z.infer<typeof jobIdSchema>;
export type ListJobsQuery = z.infer<typeof listJobsQuerySchema>;
