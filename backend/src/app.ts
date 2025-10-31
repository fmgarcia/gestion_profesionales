import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import pinoHttp from 'pino-http';
import { config } from './config/env';
import { logger } from './config/logger';
import { errorHandler } from './middlewares/errorHandler';
import authRoutes from './modules/auth/auth.routes';
import usersRoutes from './modules/users/users.routes';
import professionsRoutes from './modules/professions/professions.routes';
import professionalsRoutes from './modules/professionals/professionals.routes';
// import jobsRoutes from './modules/jobs/jobs.routes';
// import uploadsRoutes from './modules/uploads/uploads.routes';
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';

const app = express();

// Swagger configuration
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Construction Professionals API',
      version: '1.0.0',
      description: 'API para gestión de profesionales de construcción',
    },
    servers: [
      {
        url: `http://localhost:${config.port}/api`,
        description: 'Servidor de desarrollo',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
  apis: ['./src/modules/**/*.routes.ts', './src/routes/**/*.ts'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

// Middlewares
app.use(helmet()); // Seguridad HTTP headers
app.use(cors({ origin: config.cors.origin, credentials: true })); // CORS
app.use(express.json({ limit: '10mb' })); // Parse JSON
app.use(express.urlencoded({ extended: true, limit: '10mb' })); // Parse URL-encoded
app.use(pinoHttp({ logger })); // Request logging

// Servir archivos estáticos (uploads)
app.use('/uploads', express.static(config.upload.directory));

// API Docs
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    data: {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    },
  });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/professions', professionsRoutes);
app.use('/api/professionals', professionalsRoutes);
// TODO: Corregir esquema de jobs y uploads para que coincida con Prisma
// app.use('/api/jobs', jobsRoutes);
// app.use('/api/uploads', uploadsRoutes);

// 404 handler
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    error: {
      code: 'NOT_FOUND',
      message: 'Ruta no encontrada',
    },
  });
});

// Error handler (debe ser el último middleware)
app.use(errorHandler);

export default app;
