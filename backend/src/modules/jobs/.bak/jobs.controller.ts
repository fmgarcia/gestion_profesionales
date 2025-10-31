import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../db/prismaClient';
import { NotFoundError } from '../../middlewares/errorHandler';
import { successResponse } from '../../utils/response';
import { CreateJobDto, UpdateJobDto, ListJobsQuery } from './jobs.schema';

export const listJobs = async (
  req: Request<Record<string, never>, Record<string, never>, Record<string, never>, ListJobsQuery>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { page = 1, limit = 10, status, professionalId, userId } = req.query;
    const skip = (page - 1) * limit;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const where: any = {};

    if (status) where.status = status;
    if (professionalId) where.professionalId = professionalId;
    if (userId) where.userId = userId;

    const [jobs, total] = await Promise.all([
      prisma.job.findMany({
        where,
        skip,
        take: limit,
        include: {
          user: {
            select: { id: true, username: true, fullName: true, email: true },
          },
          professional: {
            include: { profession: true },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.job.count({ where }),
    ]);

    res.json(
      successResponse({
        jobs,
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

export const getJobById = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const jobId = BigInt(req.params.id);

    const job = await prisma.job.findUnique({
      where: { id: jobId },
      include: {
        user: {
          select: { id: true, username: true, fullName: true, email: true, phone: true },
        },
        professional: {
          include: { profession: true },
        },
        documents: true,
        comments: {
          include: {
            user: {
              select: { id: true, username: true, fullName: true },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!job) {
      throw new NotFoundError('Trabajo no encontrado');
    }

    res.json(successResponse(job));
  } catch (error) {
    next(error);
  }
};

export const createJob = async (
  req: Request<Record<string, never>, Record<string, never>, CreateJobDto>,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user!.id;
    const data = req.body;

    const professional = await prisma.professional.findUnique({
      where: { id: data.professionalId },
    });

    if (!professional) {
      throw new NotFoundError('Profesional no encontrado');
    }

    const job = await prisma.job.create({
      data: {
        ...data,
        userId,
        startDate: new Date(data.startDate),
        endDate: data.endDate ? new Date(data.endDate) : undefined,
      },
      include: {
        user: {
          select: { id: true, username: true, fullName: true, email: true },
        },
        professional: {
          include: { profession: true },
        },
      },
    });

    res.status(201).json(successResponse(job, 'Trabajo creado exitosamente'));
  } catch (error) {
    next(error);
  }
};

export const updateJob = async (
  req: Request<{ id: string }, Record<string, never>, UpdateJobDto>,
  res: Response,
  next: NextFunction
) => {
  try {
    const jobId = BigInt(req.params.id);
    const data = req.body;

    const existing = await prisma.job.findUnique({
      where: { id: jobId },
    });

    if (!existing) {
      throw new NotFoundError('Trabajo no encontrado');
    }

    const job = await prisma.job.update({
      where: { id: jobId },
      data: {
        ...data,
        startDate: data.startDate ? new Date(data.startDate) : undefined,
        endDate: data.endDate ? new Date(data.endDate) : undefined,
      },
      include: {
        user: {
          select: { id: true, username: true, fullName: true, email: true },
        },
        professional: {
          include: { profession: true },
        },
      },
    });

    res.json(successResponse(job, 'Trabajo actualizado exitosamente'));
  } catch (error) {
    next(error);
  }
};

export const deleteJob = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const jobId = BigInt(req.params.id);

    const job = await prisma.job.findUnique({
      where: { id: jobId },
    });

    if (!job) {
      throw new NotFoundError('Trabajo no encontrado');
    }

    await prisma.job.delete({
      where: { id: jobId },
    });

    res.json(successResponse(null, 'Trabajo eliminado exitosamente'));
  } catch (error) {
    next(error);
  }
};
