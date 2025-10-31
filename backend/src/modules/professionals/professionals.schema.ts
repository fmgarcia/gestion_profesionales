import { z } from 'zod';

export const createProfessionalSchema = z.object({
  userId: z.string().regex(/^\d+$/).optional(),
  displayName: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  company: z.string().optional(),
  description: z.string().optional(),
  email: z.string().email('Email inválido').optional(),
  phone: z.string().min(9, 'El teléfono debe tener al menos 9 caracteres').optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  province: z.string().optional(),
  postalCode: z.string().optional(),
  hourlyRate: z.number().positive().optional(),
  active: z.boolean().optional(),
});

export const updateProfessionalSchema = z.object({
  userId: z.string().regex(/^\d+$/).optional(),
  displayName: z.string().min(2).optional(),
  company: z.string().optional(),
  description: z.string().optional(),
  email: z.string().email().optional(),
  phone: z.string().min(9).optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  province: z.string().optional(),
  postalCode: z.string().optional(),
  hourlyRate: z.number().positive().optional(),
  active: z.boolean().optional(),
});

export const professionalIdSchema = z.object({
  id: z.string().regex(/^\d+$/, 'ID inválido'),
});

export const listProfessionalsQuerySchema = z.object({
  page: z.string().regex(/^\d+$/).transform(Number).optional(),
  limit: z.string().regex(/^\d+$/).transform(Number).optional(),
  search: z.string().optional(),
  professionId: z.string().regex(/^\d+$/).transform(Number).optional(),
  city: z.string().optional(),
  maxHourlyRate: z.string().regex(/^\d+(\.\d+)?$/).transform(Number).optional(),
});

export type CreateProfessionalDto = z.infer<typeof createProfessionalSchema>;
export type UpdateProfessionalDto = z.infer<typeof updateProfessionalSchema>;
export type ProfessionalIdParam = z.infer<typeof professionalIdSchema>;
export type ListProfessionalsQuery = z.infer<typeof listProfessionalsQuerySchema>;
