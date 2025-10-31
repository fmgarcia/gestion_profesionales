import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../src/utils/password';
import { logger } from '../src/config/logger';

const prisma = new PrismaClient();

async function main() {
  logger.info('🌱 Iniciando seed de base de datos...');

  // Crear roles
  const adminRole = await prisma.role.upsert({
    where: { code: 'admin' },
    update: {},
    create: {
      code: 'admin',
      name: 'Administrador',
      description: 'Usuario con permisos totales',
    },
  });

  const userRole = await prisma.role.upsert({
    where: { code: 'user' },
    update: {},
    create: {
      code: 'user',
      name: 'Usuario',
      description: 'Usuario normal, sin permisos de admin',
    },
  });

  logger.info('✅ Roles creados');

  // Crear usuarios
  const adminPassword = await hashPassword('admin123');
  const userPassword = await hashPassword('user123');

  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@example.local' },
    update: {},
    create: {
      username: 'admin',
      email: 'admin@example.local',
      passwordHash: adminPassword,
      fullName: 'Administrador Principal',
      phone: '+34-600000000',
      roleId: adminRole.id,
      isActive: true,
    },
  });

  await prisma.user.upsert({
    where: { email: 'operador@example.local' },
    update: {},
    create: {
      username: 'operador',
      email: 'operador@example.local',
      passwordHash: userPassword,
      fullName: 'Operador Plataforma',
      phone: '+34-611111111',
      roleId: userRole.id,
      isActive: true,
    },
  });

  logger.info('✅ Usuarios creados');
  logger.info(`   Admin: admin@example.local / admin123`);
  logger.info(`   User: operador@example.local / user123`);

  // Crear profesiones
  const professions = [
    {
      code: 'painter',
      name: 'Pintor',
      description: 'Trabajos de pintura interior/exterior',
    },
    {
      code: 'bricklayer',
      name: 'Albañil',
      description: 'Albañilería general y reparaciones',
    },
    {
      code: 'electrician',
      name: 'Electricista',
      description: 'Instalaciones eléctricas y reparaciones',
    },
    {
      code: 'plumber',
      name: 'Fontanero',
      description: 'Instalaciones de agua y gas',
    },
  ];

  for (const prof of professions) {
    await prisma.profession.upsert({
      where: { code: prof.code },
      update: {},
      create: prof,
    });
  }

  logger.info('✅ Profesiones creadas');

  // Crear profesionales
  const painterProf = await prisma.profession.findUnique({ where: { code: 'painter' } });
  const bricklayerProf = await prisma.profession.findUnique({ where: { code: 'bricklayer' } });
  const electricianProf = await prisma.profession.findUnique({ where: { code: 'electrician' } });

  const professional1 = await prisma.professional.upsert({
    where: { email: 'carlos@pinturas.local' },
    update: {},
    create: {
      displayName: 'Carlos Pinturas SL',
      company: 'Carlos Pinturas SL',
      description: 'Especialistas en pintura decorativa y exteriores',
      phone: '+34-612345678',
      email: 'carlos@pinturas.local',
      city: 'Alicante',
      hourlyRate: 15.0,
      active: true,
    },
  });

  const professional2 = await prisma.professional.upsert({
    where: { email: 'manuel@obras.local' },
    update: {},
    create: {
      displayName: 'Manuel Construcciones',
      company: 'Manuel Construcciones',
      description: 'Obras pequeñas y reformas',
      phone: '+34-622222222',
      email: 'manuel@obras.local',
      city: 'Valencia',
      hourlyRate: 18.5,
      active: true,
    },
  });

  const professional3 = await prisma.professional.upsert({
    where: { email: 'ana@electro.local' },
    update: {},
    create: {
      displayName: 'Ana Electricidad',
      description: 'Electricista con 8 años de experiencia',
      phone: '+34-633333333',
      email: 'ana@electro.local',
      city: 'Alicante',
      hourlyRate: 20.0,
      active: true,
    },
  });

  logger.info('✅ Profesionales creados');

  // Asignar profesiones a profesionales
  if (painterProf) {
    await prisma.professionalProfession.upsert({
      where: {
        professionalId_professionId: {
          professionalId: professional1.id,
          professionId: painterProf.id,
        },
      },
      update: {},
      create: {
        professionalId: professional1.id,
        professionId: painterProf.id,
        experienceYears: 10,
      },
    });
  }

  if (bricklayerProf) {
    await prisma.professionalProfession.upsert({
      where: {
        professionalId_professionId: {
          professionalId: professional2.id,
          professionId: bricklayerProf.id,
        },
      },
      update: {},
      create: {
        professionalId: professional2.id,
        professionId: bricklayerProf.id,
        experienceYears: 12,
      },
    });
  }

  if (electricianProf) {
    await prisma.professionalProfession.upsert({
      where: {
        professionalId_professionId: {
          professionalId: professional3.id,
          professionId: electricianProf.id,
        },
      },
      update: {},
      create: {
        professionalId: professional3.id,
        professionId: electricianProf.id,
        experienceYears: 8,
      },
    });
  }

  logger.info('✅ Profesiones asignadas a profesionales');

  // Crear un trabajo de ejemplo
  const job = await prisma.job.create({
    data: {
      title: 'Pintura portal edificio',
      description: 'Pintado de portal y rellano del 4ºA',
      budgetMin: 200.0,
      budgetMax: 450.0,
      location: 'C/ Mayor 10',
      city: 'Alicante',
      startDate: new Date('2025-11-10'),
      status: 'open',
      createdByUserId: adminUser.id,
    },
  });

  logger.info('✅ Trabajo de ejemplo creado');

  // Asignar profesional al trabajo
  await prisma.jobProfessional.create({
    data: {
      jobId: job.id,
      professionalId: professional1.id,
      assignedByUserId: adminUser.id,
      roleDescription: 'Pintor principal',
      agreedRate: 250.0,
      status: 'proposed',
    },
  });

  logger.info('✅ Profesional asignado al trabajo');

  // Crear un comentario
  await prisma.jobComment.create({
    data: {
      jobId: job.id,
      userId: adminUser.id,
      comment: 'Trabajo agregado, pendiente propuestas adicionales.',
    },
  });

  // Crear una reseña
  await prisma.professionalReview.create({
    data: {
      professionalId: professional1.id,
      jobId: job.id,
      userId: adminUser.id,
      rating: 5,
      comment: 'Buen trabajo en el portal, muy profesional.',
    },
  });

  logger.info('✅ Comentario y reseña creados');

  logger.info('🎉 Seed completado exitosamente!');
}

main()
  .catch((e) => {
    logger.error(e, 'Error durante el seed');
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
