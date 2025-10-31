# 🚀 COMANDOS DE INSTALACIÓN - COPIAR Y PEGAR

## PASO 1: Crear Base de Datos
# 1. Abre XAMPP y inicia MySQL
# 2. Abre phpMyAdmin: http://localhost/phpmyadmin
# 3. Clic en "SQL" y pega el contenido de construction_mgr.sql
# 4. Clic en "Continuar"

## PASO 2: Configurar Backend

cd backend
copy .env.example .env

# ⚠️ IMPORTANTE: Abre backend\.env en un editor y cambia estos valores:
# JWT_SECRET="pon-aqui-un-secreto-muy-largo-de-al-menos-32-caracteres-ejemplo-abc123xyz789"
# JWT_REFRESH_SECRET="pon-aqui-otro-secreto-diferente-tambien-de-32-caracteres-ejemplo-def456uvw012"

npm install
npx prisma generate
npx prisma db push
npm run seed

cd ..

## PASO 3: Configurar Frontend

cd frontend
copy .env.example .env
npm install
cd ..

## PASO 4: Instalar Tests (opcional)

npm install
npx playwright install

## PASO 5: Iniciar Aplicación

# Opción A: Usar el script automático (más fácil)
.\run_all.bat

# Opción B: Manual (necesitas 2 terminales)
# Terminal 1:
cd backend
npm run dev

# Terminal 2 (abrir otra ventana de PowerShell):
cd frontend
npm run dev

## PASO 6: Abrir en el Navegador

# Frontend: http://localhost:5173
# Backend API: http://localhost:4000/api
# API Docs (Swagger): http://localhost:4000/api/docs

## PASO 7: Login de Prueba

# Usuario Admin:
# Email: admin@example.local
# Password: admin123

# Usuario Normal:
# Email: operador@example.local
# Password: user123

## ✅ VERIFICAR QUE TODO FUNCIONA

# 1. Deberías ver el login en http://localhost:5173
# 2. Inicia sesión con admin@example.local / admin123
# 3. Deberías ver el Dashboard con 3 tarjetas de navegación
# 4. Haz clic en "Cerrar Sesión" para verificar que funciona

## 🐛 SI HAY ERRORES

# Error: "Cannot connect to database"
# Solución: Verifica que MySQL en XAMPP esté activo (luz verde)

# Error: "JWT_SECRET must be at least 32 characters"
# Solución: Edita backend\.env y pon secretos más largos

# Error: "Port 4000 already in use"
# Solución: Cierra otras aplicaciones o cambia el puerto en backend\.env

# Error: "Prisma Client not generated"
# Solución: cd backend && npx prisma generate

## 📝 COMANDOS ÚTILES

# Ver la base de datos visualmente:
cd backend
npx prisma studio

# Ejecutar tests:
npm test

# Ver logs del backend:
# Los logs aparecen en la terminal donde ejecutaste "npm run dev"

# Reinstalar dependencias si algo falla:
cd backend
rmdir /s /q node_modules
npm install

cd ..\frontend
rmdir /s /q node_modules
npm install

## 📚 DOCUMENTACIÓN

# Guía completa: SETUP_INSTRUCTIONS.md
# README detallado: README_COMPLETO.md
# Resumen de estructura: RESUMEN_ESTRUCTURA.md
