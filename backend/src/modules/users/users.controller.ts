import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../db/prismaClient';
import { hashPassword } from '../../utils/password';
import { ConflictError, NotFoundError } from '../../middlewares/errorHandler';
import { omitFields, successResponse } from '../../utils/response';
import { CreateUserDto, UpdateUserDto, ListUsersQuery } from './users.schema';

/**
 * Listar usuarios con paginación y filtros
 */
export const listUsers = async (
  req: Request<Record<string, never>, Record<string, never>, Record<string, never>, ListUsersQuery>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { page = 1, limit = 10, search, roleId, isActive } = req.query;
    const skip = (page - 1) * limit;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const where: any = {};

    if (search) {
      where.OR = [
        { username: { contains: search } },
        { email: { contains: search } },
        { fullName: { contains: search } },
      ];
    }

    if (roleId !== undefined) {
      where.roleId = roleId;
    }

    if (isActive !== undefined) {
      where.isActive = isActive;
    }

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        skip,
        take: limit,
        include: {
          role: true,
        },
        orderBy: {
          createdAt: 'desc',
        },
      }),
      prisma.user.count({ where }),
    ]);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const usersWithoutPassword = users.map((user: any) => omitFields(user, ['passwordHash']));

    res.json(
      successResponse({
        users: usersWithoutPassword,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      })
    );
  } catch (error) {
    next(error);
  }
};

/**
 * Obtener un usuario por ID
 */
export const getUserById = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = BigInt(req.params.id);

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        role: true,
      },
    });

    if (!user) {
      throw new NotFoundError('Usuario no encontrado');
    }

    const userWithoutPassword = omitFields(user, ['passwordHash']);

    res.json(successResponse(userWithoutPassword));
  } catch (error) {
    next(error);
  }
};

/**
 * Crear un nuevo usuario (solo admin)
 */
export const createUser = async (
  req: Request<Record<string, never>, Record<string, never>, CreateUserDto>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { username, email, password, fullName, phone, roleId } = req.body;

    // Verificar si el email o username ya existe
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

    // Crear usuario
    const user = await prisma.user.create({
      data: {
        username,
        email,
        passwordHash,
        fullName,
        phone,
        roleId,
      },
      include: {
        role: true,
      },
    });

    const userWithoutPassword = omitFields(user, ['passwordHash']);

    res.status(201).json(successResponse(userWithoutPassword, 'Usuario creado exitosamente'));
  } catch (error) {
    next(error);
  }
};

/**
 * Actualizar un usuario
 */
export const updateUser = async (
  req: Request<{ id: string }, Record<string, never>, UpdateUserDto>,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = BigInt(req.params.id);
    const { password, ...updateData } = req.body;

    // Verificar que el usuario existe
    const existingUser = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!existingUser) {
      throw new NotFoundError('Usuario no encontrado');
    }

    // Si se actualiza email o username, verificar que no existan
    if (updateData.email || updateData.username) {
      const conflictUser = await prisma.user.findFirst({
        where: {
          AND: [
            { id: { not: userId } },
            {
              OR: [
                ...(updateData.email ? [{ email: updateData.email }] : []),
                ...(updateData.username ? [{ username: updateData.username }] : []),
              ],
            },
          ],
        },
      });

      if (conflictUser) {
        throw new ConflictError('El email o nombre de usuario ya está en uso');
      }
    }

    // Preparar datos de actualización
    const dataToUpdate: typeof updateData & { passwordHash?: string } = { ...updateData };

    if (password) {
      dataToUpdate.passwordHash = await hashPassword(password);
    }

    // Actualizar usuario
    const user = await prisma.user.update({
      where: { id: userId },
      data: dataToUpdate,
      include: {
        role: true,
      },
    });

    const userWithoutPassword = omitFields(user, ['passwordHash']);

    res.json(successResponse(userWithoutPassword, 'Usuario actualizado exitosamente'));
  } catch (error) {
    next(error);
  }
};

/**
 * Eliminar un usuario (soft delete)
 */
export const deleteUser = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = BigInt(req.params.id);

    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundError('Usuario no encontrado');
    }

    // Soft delete
    await prisma.user.update({
      where: { id: userId },
      data: { isActive: false },
    });

    res.json(successResponse(null, 'Usuario eliminado exitosamente'));
  } catch (error) {
    next(error);
  }
};
