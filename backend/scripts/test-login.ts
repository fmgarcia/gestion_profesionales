import axios from 'axios';

const API_URL = 'http://localhost:4000/api';

async function testLogin() {
  console.log('🔐 Probando login con identificador...\n');
  
  // Prueba 1: Login con email
  console.log('📧 Prueba 1: Login con EMAIL');
  try {
    const response1 = await axios.post(`${API_URL}/auth/login`, {
      identifier: 'admin@example.local',
      password: 'admin123'
    });
    console.log('✅ Login exitoso con email');
    console.log('   Usuario:', response1.data.data.user.username);
    console.log('   Email:', response1.data.data.user.email);
    console.log('   Token generado:', response1.data.data.accessToken ? 'Sí' : 'No');
  } catch (error: any) {
    console.log('❌ Error:', error.response?.data?.message || error.message);
  }
  
  console.log('\n👤 Prueba 2: Login con USERNAME');
  try {
    const response2 = await axios.post(`${API_URL}/auth/login`, {
      identifier: 'admin',
      password: 'admin123'
    });
    console.log('✅ Login exitoso con username');
    console.log('   Usuario:', response2.data.data.user.username);
    console.log('   Email:', response2.data.data.user.email);
    console.log('   Token generado:', response2.data.data.accessToken ? 'Sí' : 'No');
  } catch (error: any) {
    console.log('❌ Error:', error.response?.data?.message || error.message);
  }
  
  console.log('\n❌ Prueba 3: Login con CONTRASEÑA INCORRECTA');
  try {
    const response3 = await axios.post(`${API_URL}/auth/login`, {
      identifier: 'admin',
      password: 'wrongpassword'
    });
    console.log('❌ No debería llegar aquí');
  } catch (error: any) {
    console.log('✅ Error esperado:', error.response?.data?.message || error.message);
  }
}

testLogin().then(() => {
  console.log('\n✅ Pruebas completadas');
  process.exit(0);
}).catch((error) => {
  console.error('❌ Error inesperado:', error);
  process.exit(1);
});
