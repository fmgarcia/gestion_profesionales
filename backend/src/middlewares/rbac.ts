import { Request, Response, NextFunction } from 'express';
import { AuthorizationError } from './errorHandler';

/**
 * Middleware para verificar que el usuario tiene un rol específico
 * Debe usarse después de authenticateToken
 */
export const requireRole = (...allowedRoles: string[]) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new AuthorizationError('Usuario no autenticado'));
    }

    const userRole = req.user.roleCode;

    if (!allowedRoles.includes(userRole)) {
      return next(
        new AuthorizationError(
          `Acceso denegado. Se requiere uno de los siguientes roles: ${allowedRoles.join(', ')}`
        )
      );
    }

    next();
  };
};

/**
 * Middleware para verificar que el usuario es admin
 */
export const requireAdmin = requireRole('admin');

/**
 * Middleware para verificar que el usuario es el propietario del recurso o admin
 */
export const requireOwnerOrAdmin = (userIdGetter: (req: Request) => bigint | string) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new AuthorizationError('Usuario no autenticado'));
    }

    const resourceUserId = userIdGetter(req);
    const requestUserId = req.user.id;
    const isAdmin = req.user.roleCode === 'admin';

    // Normalizar a string para comparación
    const resourceUserIdStr = resourceUserId.toString();
    const requestUserIdStr = requestUserId.toString();

    if (resourceUserIdStr !== requestUserIdStr && !isAdmin) {
      return next(new AuthorizationError('No tienes permisos para acceder a este recurso'));
    }

    next();
  };
};
