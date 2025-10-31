import { z } from 'zod';

/**
 * Schema para login
 */
export const loginSchema = z.object({
  identifier: z.string().min(3, 'Usuario o email requerido'), // Puede ser username o email
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

/**
 * Schema para registro
 */
export const registerSchema = z.object({
  username: z.string().min(3, 'El nombre de usuario debe tener al menos 3 caracteres'),
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
  fullName: z.string().optional(),
  phone: z.string().optional(),
});

/**
 * Schema para refresh token
 */
export const refreshTokenSchema = z.object({
  refreshToken: z.string(),
});

export type LoginDto = z.infer<typeof loginSchema>;
export type RegisterDto = z.infer<typeof registerSchema>;
export type RefreshTokenDto = z.infer<typeof refreshTokenSchema>;
