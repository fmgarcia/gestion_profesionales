import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../db/prismaClient';
import { NotFoundError, ValidationError } from '../../middlewares/errorHandler';
import { successResponse } from '../../utils/response';
import path from 'path';
import fs from 'fs';
import { config } from '../../config/env';

export const uploadDocument = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.file) {
      throw new ValidationError('No se ha subido ningún archivo');
    }

    const { jobId } = req.body;

    if (!jobId) {
      throw new ValidationError('Se requiere el ID del trabajo');
    }

    const job = await prisma.job.findUnique({
      where: { id: BigInt(jobId) },
    });

    if (!job) {
      throw new NotFoundError('Trabajo no encontrado');
    }

    const document = await prisma.document.create({
      data: {
        fileName: req.file.originalname,
        filePath: req.file.filename,
        fileSize: req.file.size,
        mimeType: req.file.mimetype,
        jobId: BigInt(jobId),
      },
    });

    res.status(201).json(
      successResponse(document, 'Documento subido exitosamente')
    );
  } catch (error) {
    // Si hay error, eliminar el archivo subido
    if (req.file) {
      const filePath = path.join(config.upload.directory, req.file.filename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }
    next(error);
  }
};

export const getDocument = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const documentId = BigInt(req.params.id);

    const document = await prisma.document.findUnique({
      where: { id: documentId },
    });

    if (!document) {
      throw new NotFoundError('Documento no encontrado');
    }

    const filePath = path.join(config.upload.directory, document.filePath);

    if (!fs.existsSync(filePath)) {
      throw new NotFoundError('Archivo no encontrado en el servidor');
    }

    res.download(filePath, document.fileName);
  } catch (error) {
    next(error);
  }
};

export const deleteDocument = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const documentId = BigInt(req.params.id);

    const document = await prisma.document.findUnique({
      where: { id: documentId },
    });

    if (!document) {
      throw new NotFoundError('Documento no encontrado');
    }

    // Eliminar archivo físico
    const filePath = path.join(config.upload.directory, document.filePath);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // Eliminar registro de la base de datos
    await prisma.document.delete({
      where: { id: documentId },
    });

    res.json(successResponse(null, 'Documento eliminado exitosamente'));
  } catch (error) {
    next(error);
  }
};
