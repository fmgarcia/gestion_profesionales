import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../db/prismaClient';
import { ConflictError, NotFoundError } from '../../middlewares/errorHandler';
import { successResponse } from '../../utils/response';
import { CreateProfessionDto, UpdateProfessionDto, ListProfessionsQuery } from './professions.schema';

export const listProfessions = async (
  req: Request<Record<string, never>, Record<string, never>, Record<string, never>, ListProfessionsQuery>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { search } = req.query;

    const where = search
      ? {
          OR: [
            { name: { contains: search } },
            { description: { contains: search } },
          ],
        }
      : {};

    const professions = await prisma.profession.findMany({
      where,
      orderBy: { name: 'asc' },
      include: {
        _count: {
          select: { professionals: true },
        },
      },
    });

    res.json(successResponse({ professions }));
  } catch (error) {
    next(error);
  }
};

export const getProfessionById = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const professionId = parseInt(req.params.id);

    const profession = await prisma.profession.findUnique({
      where: { id: professionId },
      include: {
        _count: {
          select: { professionals: true },
        },
      },
    });

    if (!profession) {
      throw new NotFoundError('Profesión no encontrada');
    }

    res.json(successResponse(profession));
  } catch (error) {
    next(error);
  }
};

export const createProfession = async (
  req: Request<Record<string, never>, Record<string, never>, CreateProfessionDto>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { code, name, description } = req.body;

    const existing = await prisma.profession.findFirst({
      where: {
        OR: [{ code }, { name }],
      },
    });

    if (existing) {
      throw new ConflictError('Ya existe una profesión con ese código o nombre');
    }

    const profession = await prisma.profession.create({
      data: { code, name, description },
    });

    res.status(201).json(successResponse(profession, 'Profesión creada exitosamente'));
  } catch (error) {
    next(error);
  }
};

export const updateProfession = async (
  req: Request<{ id: string }, Record<string, never>, UpdateProfessionDto>,
  res: Response,
  next: NextFunction
) => {
  try {
    const professionId = parseInt(req.params.id);
    const { code, name, description } = req.body;

    const existing = await prisma.profession.findUnique({
      where: { id: professionId },
    });

    if (!existing) {
      throw new NotFoundError('Profesión no encontrada');
    }

    if (code || name) {
      const conflict = await prisma.profession.findFirst({
        where: {
          AND: [
            {
              OR: [
                code ? { code } : {},
                name ? { name } : {},
              ],
            },
            { id: { not: professionId } },
          ],
        },
      });

      if (conflict) {
        throw new ConflictError('Ya existe otra profesión con ese código o nombre');
      }
    }

    const profession = await prisma.profession.update({
      where: { id: professionId },
      data: { code, name, description },
    });

    res.json(successResponse(profession, 'Profesión actualizada exitosamente'));
  } catch (error) {
    next(error);
  }
};

export const deleteProfession = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const professionId = parseInt(req.params.id);

    const profession = await prisma.profession.findUnique({
      where: { id: professionId },
      include: {
        _count: {
          select: { professionals: true },
        },
      },
    });

    if (!profession) {
      throw new NotFoundError('Profesión no encontrada');
    }

    if (profession._count.professionals > 0) {
      throw new ConflictError('No se puede eliminar una profesión con profesionales asociados');
    }

    await prisma.profession.delete({
      where: { id: professionId },
    });

    res.json(successResponse(null, 'Profesión eliminada exitosamente'));
  } catch (error) {
    next(error);
  }
};
