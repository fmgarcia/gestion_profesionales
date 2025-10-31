import { hashPassword, comparePassword } from '../src/utils/password';
import { prisma } from '../src/db/prismaClient';

async function checkPassword() {
  console.log('🔍 Verificando contraseña del usuario admin...\n');

  // Buscar usuario admin
  const admin = await prisma.user.findFirst({
    where: {
      OR: [
        { email: 'admin@example.local' },
        { username: 'admin' },
      ],
    },
  });

  if (!admin) {
    console.error('❌ Usuario admin no encontrado');
    return;
  }

  console.log('✅ Usuario encontrado:');
  console.log(`   ID: ${admin.id}`);
  console.log(`   Username: ${admin.username}`);
  console.log(`   Email: ${admin.email}`);
  console.log(`   Active: ${admin.isActive}`);
  console.log(`   Password Hash: ${admin.passwordHash.substring(0, 50)}...`);

  // Verificar contraseña
  console.log('\n🔐 Probando contraseña "admin123"...');
  const isValid = await comparePassword('admin123', admin.passwordHash);
  console.log(`   Resultado: ${isValid ? '✅ VÁLIDA' : '❌ INVÁLIDA'}`);

  // Generar nuevo hash
  console.log('\n🔄 Generando nuevo hash para "admin123"...');
  const newHash = await hashPassword('admin123');
  console.log(`   Nuevo Hash: ${newHash.substring(0, 50)}...`);

  // Verificar nuevo hash
  const isNewValid = await comparePassword('admin123', newHash);
  console.log(`   Verificación: ${isNewValid ? '✅ VÁLIDA' : '❌ INVÁLIDA'}`);

  await prisma.$disconnect();
}

checkPassword().catch((error) => {
  console.error('Error:', error);
  process.exit(1);
});
