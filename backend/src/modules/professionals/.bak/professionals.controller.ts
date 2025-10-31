import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../db/prismaClient';
import { ConflictError, NotFoundError } from '../../middlewares/errorHandler';
import { successResponse } from '../../utils/response';
import { CreateProfessionalDto, UpdateProfessionalDto, ListProfessionalsQuery } from './professionals.schema';

export const listProfessionals = async (
  req: Request<Record<string, never>, Record<string, never>, Record<string, never>, ListProfessionalsQuery>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { page = 1, limit = 10, search, professionId, city, maxHourlyRate } = req.query;
    const skip = (page - 1) * limit;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const where: any = { active: true };

    if (search) {
      where.OR = [
        { displayName: { contains: search } },
        { email: { contains: search } },
        { city: { contains: search } },
        { company: { contains: search } },
      ];
    }

    if (city) {
      where.city = { contains: city };
    }

    if (maxHourlyRate !== undefined) {
      where.hourlyRate = { lte: maxHourlyRate };
    }

    // Si se filtra por profesión, necesitamos usar la relación many-to-many
    if (professionId !== undefined) {
      where.professions = {
        some: {
          professionId: professionId,
        },
      };
    }

    const [professionals, total] = await Promise.all([
      prisma.professional.findMany({
        where,
        skip,
        take: limit,
        include: {
          professions: {
            include: {
              profession: true,
            },
          },
          _count: {
            select: {
              reviews: true,
              jobs: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.professional.count({ where }),
    ]);

    res.json(
      successResponse({
        professionals,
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

export const getProfessionalById = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const professionalId = BigInt(req.params.id);

    const professional = await prisma.professional.findUnique({
      where: { id: professionalId },
      include: {
        professions: {
          include: {
            profession: true,
          },
        },
        reviews: {
          include: {
            user: {
              select: {
                id: true,
                username: true,
                fullName: true,
              },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
        jobs: {
          include: {
            job: {
              include: {
                createdBy: {
                  select: {
                    id: true,
                    username: true,
                    fullName: true,
                  },
                },
              },
            },
          },
          take: 10,
        },
        documents: true,
        _count: {
          select: {
            reviews: true,
            jobs: true,
            documents: true,
          },
        },
      },
    });

    if (!professional) {
      throw new NotFoundError('Profesional no encontrado');
    }

    // Calcular rating promedio usando _count o los datos reales
    const reviews = professional.reviews || [];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const avgRating = reviews.length > 0
      ? reviews.reduce((acc: number, r: any) => acc + r.rating, 0) / reviews.length
      : 0;

    res.json(
      successResponse({
        ...professional,
        avgRating: Math.round(avgRating * 10) / 10,
      })
    );
  } catch (error) {
    next(error);
  }
};

export const createProfessional = async (
  req: Request<Record<string, never>, Record<string, never>, CreateProfessionalDto>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { displayName, company, description, phone, email, address, city, province, postalCode, hourlyRate } = req.body;

    if (email) {
      const existingEmail = await prisma.professional.findFirst({
        where: { email },
      });

      if (existingEmail) {
        throw new ConflictError('Ya existe un profesional con ese email');
      }
    }

    const professional = await prisma.professional.create({
      data: {
        displayName,
        company,
        description,
        phone,
        email,
        address,
        city,
        province,
        postalCode,
        hourlyRate,
      },
      include: {
        professions: {
          include: {
            profession: true,
          },
        },
      },
    });

    res.status(201).json(successResponse(professional, 'Profesional creado exitosamente'));
  } catch (error) {
    next(error);
  }
};

export const updateProfessional = async (
  req: Request<{ id: string }, Record<string, never>, UpdateProfessionalDto>,
  res: Response,
  next: NextFunction
) => {
  try {
    const professionalId = BigInt(req.params.id);
    const data = req.body;

    const existing = await prisma.professional.findUnique({
      where: { id: professionalId },
    });

    if (!existing) {
      throw new NotFoundError('Profesional no encontrado');
    }

    if (data.email) {
      const emailConflict = await prisma.professional.findFirst({
        where: {
          AND: [{ email: data.email }, { id: { not: professionalId } }],
        },
      });

      if (emailConflict) {
        throw new ConflictError('Ya existe otro profesional con ese email');
      }
    }

    const professional = await prisma.professional.update({
      where: { id: professionalId },
      data,
      include: {
        professions: {
          include: {
            profession: true,
          },
        },
      },
    });

    res.json(successResponse(professional, 'Profesional actualizado exitosamente'));
  } catch (error) {
    next(error);
  }
};

export const deleteProfessional = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const professionalId = BigInt(req.params.id);

    const professional = await prisma.professional.findUnique({
      where: { id: professionalId },
    });

    if (!professional) {
      throw new NotFoundError('Profesional no encontrado');
    }

    await prisma.professional.update({
      where: { id: professionalId },
      data: { active: false },
    });

    res.json(successResponse(null, 'Profesional eliminado exitosamente'));
  } catch (error) {
    next(error);
  }
};
