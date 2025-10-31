import { hashPassword } from '../src/utils/password';
import { prisma } from '../src/db/prismaClient';

async function resetAdminPassword() {
  console.log('🔄 Actualizando contraseña del usuario admin...\n');

  // Generar hash para admin123
  const newHash = await hashPassword('admin123');

  // Actualizar usuario admin
  const updated = await prisma.user.update({
    where: { email: 'admin@example.local' },
    data: {
      passwordHash: newHash,
    },
  });

  console.log('✅ Contraseña actualizada correctamente');
  console.log(`   Email: ${updated.email}`);
  console.log(`   Username: ${updated.username}`);
  console.log(`   Nueva contraseña: admin123\n`);

  await prisma.$disconnect();
}

resetAdminPassword().catch((error) => {
  console.error('Error:', error);
  process.exit(1);
});
