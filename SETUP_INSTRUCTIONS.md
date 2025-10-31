# Instrucciones de Puesta en Marcha - Sistema de Gestión de Profesionales

## 📋 Índice

1. [Requisitos Previos](#requisitos-previos)
2. [Configuración Inicial](#configuración-inicial)
3. [Instalación de Dependencias](#instalación-de-dependencias)
4. [Configuración de Base de Datos](#configuración-de-base-de-datos)
5. [Iniciar la Aplicación](#iniciar-la-aplicación)
6. [Usuarios de Prueba](#usuarios-de-prueba)
7. [Próximos Pasos](#próximos-pasos)
8. [Solución de Problemas](#solución-de-problemas)

---

## 📦 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- ✅ **Node.js** (versión 18.x o superior) - [Descargar](https://nodejs.org/)
- ✅ **XAMPP** con MySQL activo - [Descargar](https://www.apachefriends.org/)
- ✅ **Git** (opcional) - [Descargar](https://git-scm.com/)

### Verificar instalaciones:

```powershell
node --version    # Debe mostrar v18.x.x o superior
npm --version     # Debe mostrar v9.x.x o superior
```

---

## ⚙️ Configuración Inicial

### 1. Crear la Base de Datos

1. Inicia **XAMPP** y arranca el servicio **MySQL**
2. Abre **phpMyAdmin** en tu navegador: http://localhost/phpmyadmin
3. Ejecuta el script SQL que se encuentra en `construction_mgr.sql`:
   - Haz clic en "SQL" en el menú superior
   - Copia y pega el contenido del archivo `construction_mgr.sql`
   - Haz clic en "Continuar" para ejecutar el script

Esto creará la base de datos `construction_mgr` con todas las tablas necesarias.

### 2. Configurar Variables de Entorno

#### Backend (.env)

Crea el archivo `.env` en la carpeta `backend/` copiando el archivo de ejemplo:

```powershell
cd backend
copy .env.example .env
```

El archivo `.env` debe contener (ya configurado para XAMPP local):

```env
# Base de Datos
DATABASE_URL="mysql://root:@localhost:3306/construction_mgr"

# JWT Secrets (CAMBIAR EN PRODUCCIÓN)
JWT_SECRET="tu-super-secreto-jwt-de-al-menos-32-caracteres-aqui"
JWT_REFRESH_SECRET="tu-super-secreto-refresh-jwt-de-al-menos-32-caracteres-aqui"

# Servidor
PORT=4000
NODE_ENV=development

# CORS
CORS_ORIGIN=http://localhost:5173

# Límites
MAX_FILE_SIZE_MB=5
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

**⚠️ IMPORTANTE:** Cambia los valores de `JWT_SECRET` y `JWT_REFRESH_SECRET` por cadenas únicas de al menos 32 caracteres antes de usar en producción.

#### Frontend (.env)

Crea el archivo `.env` en la carpeta `frontend/` copiando el archivo de ejemplo:

```powershell
cd ..\frontend
copy .env.example .env
```

El archivo `.env` debe contener:

```env
VITE_API_URL=http://localhost:4000/api
```

---

## 📥 Instalación de Dependencias

### Backend

```powershell
cd backend
npm install
```

Esto instalará todas las dependencias del backend (Express, Prisma, JWT, bcrypt, etc.).

### Frontend

```powershell
cd ..\frontend
npm install
```

Esto instalará todas las dependencias del frontend (React, Vite, TailwindCSS, etc.).

### Tests (opcional)

```powershell
cd ..
npm install
```

Esto instalará Playwright para los tests E2E.

---

## 🗄️ Configuración de Base de Datos

### Aplicar migraciones de Prisma

Prisma necesita sincronizar su esquema con la base de datos:

```powershell
cd backend
npx prisma generate
npx prisma db push
```

### Poblar la base de datos con datos de prueba

Ejecuta el script de seed para crear roles, usuarios de prueba y datos de ejemplo:

```powershell
npm run seed
```

Esto creará:
- 2 roles: Admin y User
- 2 usuarios de prueba (ver sección [Usuarios de Prueba](#usuarios-de-prueba))
- 4 profesiones: Pintor, Albañil, Electricista, Fontanero
- 3 profesionales de ejemplo
- 1 trabajo de ejemplo con asignación
- Comentarios y reseñas de ejemplo

---

## 🚀 Iniciar la Aplicación

### Opción 1: Usar el script automático (Windows)

Desde la raíz del proyecto, ejecuta:

```powershell
.\run_all.bat
```

Esto abrirá 2 ventanas de terminal:
- Una para el **backend** (puerto 4000)
- Una para el **frontend** (puerto 5173)

### Opción 2: Iniciar manualmente

#### Terminal 1 - Backend:

```powershell
cd backend
npm run dev
```

El backend estará disponible en: http://localhost:4000

#### Terminal 2 - Frontend (en otra terminal):

```powershell
cd frontend
npm run dev
```

El frontend estará disponible en: http://localhost:5173

---

## 👤 Usuarios de Prueba

Una vez iniciada la aplicación, puedes acceder con estas credenciales:

### Administrador
- **Email:** `admin@example.local`
- **Contraseña:** `admin123`
- **Permisos:** Acceso completo (CRUD de usuarios, profesiones, profesionales, trabajos)

### Operador/Usuario
- **Email:** `operador@example.local`
- **Contraseña:** `user123`
- **Permisos:** Ver y gestionar trabajos, ver profesionales (sin acceso al panel de administración)

---

## 🎯 Próximos Pasos

La estructura básica de la aplicación está creada. Los siguientes módulos necesitan implementación completa:

### Backend - Módulos REST API pendientes:

1. **Módulo de Usuarios** (`backend/src/modules/users/`)
   - GET /api/users - Listar usuarios (admin)
   - GET /api/users/:id - Ver usuario (admin)
   - PUT /api/users/:id - Actualizar usuario (admin)
   - DELETE /api/users/:id - Eliminar usuario (admin)

2. **Módulo de Profesiones** (`backend/src/modules/professions/`)
   - GET /api/professions - Listar profesiones
   - POST /api/professions - Crear profesión (admin)
   - PUT /api/professions/:id - Actualizar profesión (admin)
   - DELETE /api/professions/:id - Eliminar profesión (admin)

3. **Módulo de Profesionales** (`backend/src/modules/professionals/`)
   - GET /api/professionals - Listar profesionales con filtros
   - GET /api/professionals/:id - Ver detalle de profesional
   - POST /api/professionals - Crear profesional (admin)
   - PUT /api/professionals/:id - Actualizar profesional (admin/propietario)
   - DELETE /api/professionals/:id - Eliminar profesional (admin)
   - POST /api/professionals/:id/documents - Subir documento
   - GET /api/search/professionals - Búsqueda avanzada con filtros

4. **Módulo de Trabajos** (`backend/src/modules/jobs/`)
   - GET /api/jobs - Listar trabajos
   - GET /api/jobs/:id - Ver detalle de trabajo
   - POST /api/jobs - Crear trabajo
   - PUT /api/jobs/:id - Actualizar trabajo
   - DELETE /api/jobs/:id - Eliminar trabajo
   - POST /api/jobs/:id/professionals - Asignar profesional a trabajo
   - POST /api/jobs/:id/comments - Añadir comentario
   - POST /api/professionals/:id/reviews - Añadir reseña

### Frontend - Páginas pendientes de implementación:

Las páginas actuales son **placeholders**. Necesitan implementación completa:

1. **Páginas de Profesionales**
   - `frontend/src/pages/Professionals/List.tsx` - Lista con búsqueda y filtros
   - `frontend/src/pages/Professionals/Detail.tsx` - Detalle con documentos, reseñas, mapa

2. **Páginas de Trabajos**
   - `frontend/src/pages/Jobs/List.tsx` - Lista de trabajos con filtros de estado
   - `frontend/src/pages/Jobs/Detail.tsx` - Detalle con profesionales asignados, comentarios

3. **Páginas de Administración** (CRUD completo)
   - `frontend/src/pages/Admin/Users.tsx` - Gestión de usuarios
   - `frontend/src/pages/Admin/Professions.tsx` - Gestión de profesiones
   - `frontend/src/pages/Admin/Professionals.tsx` - Gestión de profesionales
   - `frontend/src/pages/Admin/Jobs.tsx` - Gestión de trabajos

4. **Componentes Compartidos**
   - `frontend/src/components/DataTable.tsx` - Tabla reutilizable con paginación
   - `frontend/src/components/FileUpload.tsx` - Subida de archivos con drag & drop
   - `frontend/src/components/Layout.tsx` - Layout con navegación
   - `frontend/src/components/Modal.tsx` - Modal reutilizable

### Tests - Estructura creada, pendiente de ajuste:

Los tests de ejemplo están creados en `tests/`:
- `tests/api/` - Tests de API (autenticación, CRUD)
- `tests/functional/` - Tests E2E de flujos completos
- `tests/accessibility/` - Tests de accesibilidad con axe-core
- `tests/security/` - Tests de seguridad (RBAC, rate limiting, SQL injection)
- `tests/ux/` - Tests de experiencia de usuario

Para ejecutar tests una vez implementadas las funcionalidades:

```powershell
# Instalar Playwright browsers (primera vez)
npx playwright install

# Ejecutar todos los tests
npm test

# Ejecutar solo tests de API
npm run test:api

# Ejecutar con UI interactiva
npm run test:ui
```

---

## 🐛 Solución de Problemas

### Error: "Cannot connect to database"

**Causa:** MySQL no está activo o la cadena de conexión es incorrecta.

**Solución:**
1. Verifica que XAMPP MySQL esté activo (botón verde en XAMPP)
2. Verifica que el archivo `backend/.env` tenga la URL correcta:
   ```
   DATABASE_URL="mysql://root:@localhost:3306/construction_mgr"
   ```
3. Verifica que la base de datos `construction_mgr` existe en phpMyAdmin

### Error: "JWT_SECRET must be at least 32 characters"

**Causa:** Los secretos JWT en `.env` son muy cortos.

**Solución:**
Edita `backend/.env` y cambia los valores por cadenas más largas:
```env
JWT_SECRET="mi-super-secreto-jwt-muy-largo-de-mas-de-32-caracteres"
JWT_REFRESH_SECRET="mi-super-secreto-refresh-jwt-muy-largo-de-mas-de-32-caracteres"
```

### Error: "Port 4000 already in use"

**Causa:** Otro proceso está usando el puerto 4000.

**Solución:**
1. Cierra otras aplicaciones que puedan estar usando el puerto
2. O cambia el puerto en `backend/.env`:
   ```env
   PORT=4001
   ```

### Error: "Prisma Client not generated"

**Causa:** Prisma Client no se ha generado después de la instalación.

**Solución:**
```powershell
cd backend
npx prisma generate
```

### Los estilos de Tailwind no se aplican

**Causa:** Tailwind no está compilando correctamente.

**Solución:**
1. Verifica que `frontend/src/styles/index.css` existe y tiene las directivas `@tailwind`
2. Reinicia el servidor de Vite:
   ```powershell
   cd frontend
   npm run dev
   ```

### Error 401 al hacer peticiones API

**Causa:** Token JWT expirado o no enviado.

**Solución:**
1. Cierra sesión y vuelve a iniciar sesión
2. Verifica en las DevTools (Network) que el header `Authorization: Bearer <token>` se envía
3. El token de acceso expira en 15 minutos (configurable en `backend/.env`)

---

## 📚 Recursos Adicionales

- **Documentación API:** http://localhost:4000/api/docs (Swagger UI)
- **Prisma Studio:** Interfaz visual para la base de datos
  ```powershell
  cd backend
  npx prisma studio
  ```
- **Health Check:** http://localhost:4000/api/health

---

## 📞 Soporte

Para problemas o preguntas:
1. Revisa esta guía de solución de problemas
2. Verifica los logs del terminal para mensajes de error detallados
3. Consulta la documentación de Prisma: https://www.prisma.io/docs
4. Consulta la documentación de React: https://react.dev

---

**¡Listo para desarrollar!** 🎉

Una vez completada la configuración, puedes comenzar a implementar los módulos pendientes siguiendo la estructura ya creada en los módulos de autenticación.
