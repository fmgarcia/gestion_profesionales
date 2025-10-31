import { Request, Response } from 'express';
import { prisma } from '../../db/prismaClient';
import { createProfessionalSchema, updateProfessionalSchema } from './professionals.schema';
import { z } from 'zod';

/**
 * Listar profesionales con filtros, búsqueda y paginación
 */
export const listProfessionals = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    // Filtros
    const search = req.query.search as string;
    const province = req.query.province as string;
    const active = req.query.active === 'true' ? true : req.query.active === 'false' ? false : undefined;
    const professionId = req.query.professionId ? BigInt(req.query.professionId as string) : undefined;

    // Construir where dinámicamente
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const where: any = {};

    // Búsqueda por texto
    if (search) {
      where.OR = [
        { displayName: { contains: search } },
        { company: { contains: search } },
        { description: { contains: search } },
        { email: { contains: search } },
      ];
    }

    // Filtro por provincia
    if (province) {
      where.province = province;
    }

    // Filtro por estado activo
    if (active !== undefined) {
      where.active = active;
    }

    // Filtro por profesión (many-to-many)
    if (professionId) {
      where.professions = {
        some: {
          professionId: professionId,
        },
      };
    }

    // Consulta con relaciones
    const [professionals, total] = await Promise.all([
      prisma.professional.findMany({
        where,
        include: {
          professions: {
            include: {
              profession: true,
            },
          },
        },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.professional.count({ where }),
    ]);

    // Serializar BigInt a string
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const serializedProfessionals = professionals.map((prof: any) => ({
      ...prof,
      id: prof.id.toString(),
      userId: prof.userId?.toString() || null,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      professions: prof.professions.map((pp: any) => ({
        professionId: pp.professionId,
        experienceYears: pp.experienceYears,
        certificates: pp.certificates,
        profession: {
          ...pp.profession,
        },
      })),
      hourlyRate: prof.hourlyRate ? parseFloat(prof.hourlyRate.toString()) : null,
      rating: prof.rating ? parseFloat(prof.rating.toString()) : null,
      lat: prof.lat ? parseFloat(prof.lat.toString()) : null,
      lng: prof.lng ? parseFloat(prof.lng.toString()) : null,
    }));

    res.json({
      data: serializedProfessionals,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Error al listar profesionales:', error);
    res.status(500).json({ error: 'Error al listar profesionales' });
  }
};

/**
 * Obtener un profesional por ID
 */
export const getProfessionalById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const professional = await prisma.professional.findUnique({
      where: { id: BigInt(id) },
      include: {
        professions: {
          include: {
            profession: true,
          },
        },
        documents: {
          orderBy: { uploadedAt: 'desc' },
        },
        reviews: {
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
      },
    });

    if (!professional) {
      return res.status(404).json({ error: 'Profesional no encontrado' });
    }

    // Serializar BigInt a string
    const serializedProfessional = {
      ...professional,
      id: professional.id.toString(),
      userId: professional.userId?.toString() || null,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      professions: professional.professions.map((pp: any) => ({
        professionId: pp.professionId,
        experienceYears: pp.experienceYears,
        certificates: pp.certificates,
        profession: {
          ...pp.profession,
        },
      })),
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      documents: professional.documents.map((doc: any) => ({
        ...doc,
        id: doc.id.toString(),
        professionalId: doc.professionalId.toString(),
      })),
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      reviews: professional.reviews.map((review: any) => ({
        ...review,
        id: review.id.toString(),
        professionalId: review.professionalId.toString(),
        clientId: review.clientId.toString(),
      })),
      hourlyRate: professional.hourlyRate ? parseFloat(professional.hourlyRate.toString()) : null,
      rating: professional.rating ? parseFloat(professional.rating.toString()) : null,
      lat: professional.lat ? parseFloat(professional.lat.toString()) : null,
      lng: professional.lng ? parseFloat(professional.lng.toString()) : null,
    };

    return res.json(serializedProfessional);
  } catch (error) {
    console.error('Error al obtener profesional:', error);
    return res.status(500).json({ error: 'Error al obtener profesional' });
  }
};

/**
 * Crear un nuevo profesional
 */
export const createProfessional = async (req: Request, res: Response) => {
  try {
    const validated = createProfessionalSchema.parse(req.body);

    // Verificar si el email ya existe
    if (validated.email) {
      const existing = await prisma.professional.findUnique({
        where: { email: validated.email },
      });

      if (existing) {
        return res.status(409).json({ error: 'El email ya está en uso' });
      }
    }

    // Crear profesional
    const professional = await prisma.professional.create({
      data: {
        userId: validated.userId ? BigInt(validated.userId) : null,
        displayName: validated.displayName,
        company: validated.company,
        description: validated.description,
        phone: validated.phone,
        email: validated.email,
        address: validated.address,
        city: validated.city,
        province: validated.province,
        postalCode: validated.postalCode,
        hourlyRate: validated.hourlyRate,
        active: validated.active !== undefined ? validated.active : true,
      },
    });

    // Serializar BigInt
    const serialized = {
      ...professional,
      id: professional.id.toString(),
      userId: professional.userId?.toString() || null,
      hourlyRate: professional.hourlyRate ? parseFloat(professional.hourlyRate.toString()) : null,
      rating: professional.rating ? parseFloat(professional.rating.toString()) : null,
      lat: professional.lat ? parseFloat(professional.lat.toString()) : null,
      lng: professional.lng ? parseFloat(professional.lng.toString()) : null,
    };

    return res.status(201).json(serialized);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    console.error('Error al crear profesional:', error);
    return res.status(500).json({ error: 'Error al crear profesional' });
  }
};

/**
 * Actualizar un profesional
 */
export const updateProfessional = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const validated = updateProfessionalSchema.parse(req.body);

    // Verificar que existe
    const existing = await prisma.professional.findUnique({
      where: { id: BigInt(id) },
    });

    if (!existing) {
      return res.status(404).json({ error: 'Profesional no encontrado' });
    }

    // Verificar email único si se está actualizando
    if (validated.email && validated.email !== existing.email) {
      const emailExists = await prisma.professional.findUnique({
        where: { email: validated.email },
      });

      if (emailExists) {
        return res.status(409).json({ error: 'El email ya está en uso' });
      }
    }

    // Actualizar
    const updated = await prisma.professional.update({
      where: { id: BigInt(id) },
      data: {
        userId: validated.userId !== undefined ? (validated.userId ? BigInt(validated.userId) : null) : undefined,
        displayName: validated.displayName,
        company: validated.company,
        description: validated.description,
        phone: validated.phone,
        email: validated.email,
        address: validated.address,
        city: validated.city,
        province: validated.province,
        postalCode: validated.postalCode,
        hourlyRate: validated.hourlyRate,
        active: validated.active,
      },
      include: {
        professions: {
          include: {
            profession: true,
          },
        },
      },
    });

    // Serializar
    const serialized = {
      ...updated,
      id: updated.id.toString(),
      userId: updated.userId?.toString() || null,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      professions: updated.professions.map((pp: any) => ({
        professionId: pp.professionId,
        experienceYears: pp.experienceYears,
        certificates: pp.certificates,
        profession: {
          ...pp.profession,
        },
      })),
      hourlyRate: updated.hourlyRate ? parseFloat(updated.hourlyRate.toString()) : null,
      rating: updated.rating ? parseFloat(updated.rating.toString()) : null,
      lat: updated.lat ? parseFloat(updated.lat.toString()) : null,
      lng: updated.lng ? parseFloat(updated.lng.toString()) : null,
    };

    return res.json(serialized);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    console.error('Error al actualizar profesional:', error);
    return res.status(500).json({ error: 'Error al actualizar profesional' });
  }
};

/**
 * Eliminar un profesional
 */
export const deleteProfessional = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const existing = await prisma.professional.findUnique({
      where: { id: BigInt(id) },
    });

    if (!existing) {
      return res.status(404).json({ error: 'Profesional no encontrado' });
    }

    await prisma.professional.delete({
      where: { id: BigInt(id) },
    });

    return res.status(204).send();
  } catch (error) {
    console.error('Error al eliminar profesional:', error);
    return res.status(500).json({ error: 'Error al eliminar profesional' });
  }
};

/**
 * Asignar profesiones a un profesional (many-to-many)
 */
export const assignProfessions = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { professions } = req.body; // Array de { professionId, experienceYears?, certificates? }

    if (!Array.isArray(professions)) {
      return res.status(400).json({ error: 'Se requiere un array de profesiones' });
    }

    // Verificar que el profesional existe
    const professional = await prisma.professional.findUnique({
      where: { id: BigInt(id) },
    });

    if (!professional) {
      return res.status(404).json({ error: 'Profesional no encontrado' });
    }

    // Eliminar asignaciones actuales y crear nuevas (reemplazar)
    await prisma.professionalProfession.deleteMany({
      where: { professionalId: BigInt(id) },
    });

    // Crear nuevas asignaciones
    const created = await Promise.all(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      professions.map((prof: any) =>
        prisma.professionalProfession.create({
          data: {
            professionalId: BigInt(id),
            professionId: parseInt(prof.professionId),
            experienceYears: prof.experienceYears || null,
            certificates: prof.certificates || null,
          },
          include: {
            profession: true,
          },
        })
      )
    );

    // Serializar
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const serialized = created.map((pp: any) => ({
      professionalId: pp.professionalId.toString(),
      professionId: pp.professionId,
      experienceYears: pp.experienceYears,
      certificates: pp.certificates,
      profession: {
        ...pp.profession,
      },
    }));

    return res.json(serialized);
  } catch (error) {
    console.error('Error al asignar profesiones:', error);
    return res.status(500).json({ error: 'Error al asignar profesiones' });
  }
};
