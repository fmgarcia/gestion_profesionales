import { config } from './config/env';
import { logger } from './config/logger';
import app from './app';

const PORT = config.port;

const server = app.listen(PORT, () => {
  logger.info(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
  logger.info(`📚 API Docs disponibles en http://localhost:${PORT}/api/docs`);
  logger.info(`🏥 Health check en http://localhost:${PORT}/api/health`);
});

// Graceful shutdown
const gracefulShutdown = async (signal: string) => {
  logger.info(`${signal} recibido, cerrando servidor...`);
  
  server.close(async () => {
    logger.info('Servidor cerrado');
    
    // Cerrar conexión a base de datos
    const { prisma } = await import('./db/prismaClient');
    await prisma.$disconnect();
    
    process.exit(0);
  });

  // Forzar cierre después de 10 segundos
  setTimeout(() => {
    logger.error('Forzando cierre después de 10 segundos');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
