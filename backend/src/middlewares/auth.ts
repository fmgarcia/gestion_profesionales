import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config/env';
import { AuthenticationError } from './errorHandler';
import { prisma } from '../db/prismaClient';

// Extender el tipo Request para incluir user
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: {
        id: bigint;
        email: string;
        username: string;
        roleId: number;
        roleCode: string;
      };
    }
  }
}

interface JwtPayload {
  userId: string;
  email: string;
  username: string;
  roleId: number;
  roleCode: string;
}

/**
 * Middleware para verificar JWT y autenticar usuario
 */
export const authenticateToken = async (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  try {
    // Obtener token del header Authorization
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      throw new AuthenticationError('Token no proporcionado');
    }

    // Verificar token
    const decoded = jwt.verify(token, config.jwt.secret) as JwtPayload;

    // Verificar que el usuario existe y está activo
    const user = await prisma.user.findUnique({
      where: { id: BigInt(decoded.userId) },
      include: { role: true },
    });

    if (!user || !user.isActive) {
      throw new AuthenticationError('Usuario no válido o inactivo');
    }

    // Adjuntar información del usuario al request
    req.user = {
      id: user.id,
      email: user.email,
      username: user.username,
      roleId: user.roleId,
      roleCode: user.role.code,
    };

    next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      next(new AuthenticationError('Token inválido'));
    } else if (error instanceof jwt.TokenExpiredError) {
      next(new AuthenticationError('Token expirado'));
    } else {
      next(error);
    }
  }
};

/**
 * Middleware opcional de autenticación
 * No falla si no hay token, solo adjunta el usuario si existe
 */
export const optionalAuth = async (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return next();
    }

    const decoded = jwt.verify(token, config.jwt.secret) as JwtPayload;
    const user = await prisma.user.findUnique({
      where: { id: BigInt(decoded.userId) },
      include: { role: true },
    });

    if (user && user.isActive) {
      req.user = {
        id: user.id,
        email: user.email,
        username: user.username,
        roleId: user.roleId,
        roleCode: user.role.code,
      };
    }

    next();
  } catch (error) {
    // Ignorar errores y continuar sin usuario autenticado
    next();
  }
};
