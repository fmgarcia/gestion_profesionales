import { PrismaClient } from '@prisma/client';
import { logger } from '../config/logger';

// Singleton de Prisma Client
// Evita múltiples instancias durante el desarrollo con hot-reload
declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

export const prisma =
  global.prisma ||
  new PrismaClient({
    log:
      process.env.NODE_ENV === 'development'
        ? [
            { level: 'query', emit: 'event' },
            { level: 'error', emit: 'stdout' },
            { level: 'warn', emit: 'stdout' },
          ]
        : ['error'],
  });

// Log de queries en desarrollo
if (process.env.NODE_ENV === 'development') {
  prisma.$on('query' as never, (e: any) => {
    logger.debug({ query: e.query, params: e.params }, 'Prisma Query');
  });
}

// Guardar en global para reutilizar en desarrollo
if (process.env.NODE_ENV !== 'production') {
  global.prisma = prisma;
}

// Manejo graceful de shutdown
process.on('beforeExit', async () => {
  await prisma.$disconnect();
});

export default prisma;
