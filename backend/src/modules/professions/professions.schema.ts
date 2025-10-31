import { z } from 'zod';

export const createProfessionSchema = z.object({
  code: z.string().min(2, 'El código debe tener al menos 2 caracteres').max(50),
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  description: z.string().optional(),
});

export const updateProfessionSchema = z.object({
  code: z.string().min(2).max(50).optional(),
  name: z.string().min(2).optional(),
  description: z.string().optional(),
});

export const professionIdSchema = z.object({
  id: z.string().regex(/^\d+$/, 'ID inválido'),
});

export const listProfessionsQuerySchema = z.object({
  search: z.string().optional(),
});

export type CreateProfessionDto = z.infer<typeof createProfessionSchema>;
export type UpdateProfessionDto = z.infer<typeof updateProfessionSchema>;
export type ProfessionIdParam = z.infer<typeof professionIdSchema>;
export type ListProfessionsQuery = z.infer<typeof listProfessionsQuerySchema>;
