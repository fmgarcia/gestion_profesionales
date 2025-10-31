import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../db/prismaClient';
import { hashPassword, comparePassword } from '../../utils/password';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../../utils/jwt';
import { ConflictError, AuthenticationError } from '../../middlewares/errorHandler';
import { omitFields, successResponse } from '../../utils/response';
import { LoginDto, RegisterDto, RefreshTokenDto } from './auth.schema';

/**
 * Registro de usuario
 */
export const register = async (req: Request<Record<string, never>, Record<string, never>, RegisterDto>, res: Response, next: NextFunction) => {
  try {
    const { username, email, password, fullName, phone } = req.body;

    // Verificar si el email ya existe
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ email }, { username }],
      },
    });

    if (existingUser) {
      throw new ConflictError(
        existingUser.email === email
          ? 'El email ya está registrado'
          : 'El nombre de usuario ya está en uso'
      );
    }

    // Hashear password
    const passwordHash = await hashPassword(password);

    // Crear usuario (por defecto con rol 'user', roleId=2)
    const user = await prisma.user.create({
      data: {
        username,
        email,
        passwordHash,
        fullName,
        phone,
        roleId: 2, // role 'user'
      },
      include: {
        role: true,
      },
    });

    // Generar tokens
    const payload = {
      userId: user.id.toString(),
      email: user.email,
      username: user.username,
      roleId: user.roleId,
      roleCode: user.role.code,
    };

    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    // Omitir passwordHash
    const userResponse = omitFields(user, ['passwordHash']);

    res.status(201).json(
      successResponse({
        user: userResponse,
        accessToken,
        refreshToken,
      }, 'Usuario registrado exitosamente')
    );
  } catch (error) {
    next(error);
  }
};

/**
 * Login de usuario
 */
export const login = async (req: Request<Record<string, never>, Record<string, never>, LoginDto>, res: Response, next: NextFunction) => {
  try {
    const { identifier, password } = req.body;

    // Buscar usuario por email o username
    const user = await prisma.user.findFirst({
      where: {
        OR: [
          { email: identifier },
          { username: identifier },
        ],
      },
      include: { role: true },
    });

    if (!user || !user.isActive) {
      throw new AuthenticationError('Credenciales inválidas');
    }

    // Verificar password
    const isPasswordValid = await comparePassword(password, user.passwordHash);

    if (!isPasswordValid) {
      throw new AuthenticationError('Credenciales inválidas');
    }

    // Generar tokens
    const payload = {
      userId: user.id.toString(),
      email: user.email,
      username: user.username,
      roleId: user.roleId,
      roleCode: user.role.code,
    };

    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    // Omitir passwordHash
    const userResponse = omitFields(user, ['passwordHash']);

    res.json(
      successResponse({
        user: userResponse,
        accessToken,
        refreshToken,
      }, 'Login exitoso')
    );
  } catch (error) {
    next(error);
  }
};

/**
 * Renovar access token con refresh token
 */
export const refresh = async (req: Request<Record<string, never>, Record<string, never>, RefreshTokenDto>, res: Response, next: NextFunction) => {
  try {
    const { refreshToken } = req.body;

    // Verificar refresh token
    const decoded = verifyRefreshToken(refreshToken);

    // Verificar que el usuario aún existe y está activo
    const user = await prisma.user.findUnique({
      where: { id: BigInt(decoded.userId) },
      include: { role: true },
    });

    if (!user || !user.isActive) {
      throw new AuthenticationError('Usuario no válido');
    }

    // Generar nuevo access token
    const payload = {
      userId: user.id.toString(),
      email: user.email,
      username: user.username,
      roleId: user.roleId,
      roleCode: user.role.code,
    };

    const accessToken = generateAccessToken(payload);

    res.json(
      successResponse({
        accessToken,
      }, 'Token renovado exitosamente')
    );
  } catch (error) {
    if (error instanceof Error && error.name === 'JsonWebTokenError') {
      next(new AuthenticationError('Refresh token inválido'));
    } else if (error instanceof Error && error.name === 'TokenExpiredError') {
      next(new AuthenticationError('Refresh token expirado'));
    } else {
      next(error);
    }
  }
};

/**
 * Logout (placeholder - en una implementación completa se invalidaría el refresh token)
 */
export const logout = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    // En una implementación completa, aquí se invalidaría el refresh token
    // Por ejemplo, agregándolo a una lista negra en Redis
    
    res.json(
      successResponse(null, 'Logout exitoso')
    );
  } catch (error) {
    next(error);
  }
};
