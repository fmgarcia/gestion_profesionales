# 🏗️ Sistema de Gestión de Profesionales de la Construcción

Sistema completo de gestión para profesionales de la construcción (pintores, albañiles, electricistas, fontaneros, etc.). Incluye backend REST API con Node.js + Express + Prisma y frontend con React + Vite.

## 🚀 Características Principales

### Funcionalidades Implementadas

- ✅ **Autenticación completa** con JWT (access + refresh tokens)
- ✅ **Control de roles** (Admin y Usuario) con RBAC
- ✅ **Base de datos MySQL** con Prisma ORM
- ✅ **Frontend React** con TailwindCSS
- ✅ **Seguridad robusta** (helmet, rate limiting, CORS, Zod validation)
- ✅ **Sistema de logging** con Pino
- ✅ **Tests configurados** (Playwright para E2E, API, accesibilidad)

### Módulos por Desarrollar

- 🔄 Gestión de Profesionales (CRUD + búsqueda avanzada)
- 🔄 Gestión de Trabajos (CRUD + asignación de profesionales)
- 🔄 Sistema de documentos (subida de archivos)
- 🔄 Sistema de comentarios y reseñas
- 🔄 Búsqueda geolocalizada (con coordenadas lat/lng)
- 🔄 Panel de administración completo

## 📋 Requisitos Previos

- **Node.js** 18.x o superior
- **XAMPP** con MySQL activo
- **npm** o **yarn**

## 🛠️ Instalación Rápida

### 1. Clonar/Descargar el proyecto

```bash
cd "C:\Users\Fran\Documents\IES2526\Proyecto Intermodular\gestion_profesionales"
```

### 2. Configurar Base de Datos

1. Inicia **XAMPP** y arranca **MySQL**
2. Abre phpMyAdmin: <http://localhost/phpmyadmin>
3. Ejecuta el script SQL: `construction_mgr.sql`

### 3. Configurar Variables de Entorno

#### Backend

```bash
cd backend
copy .env.example .env
```

Edita `backend/.env` y configura los secretos JWT (mínimo 32 caracteres):

```env
DATABASE_URL="mysql://root:@localhost:3306/construction_mgr"
JWT_SECRET="tu-super-secreto-jwt-de-al-menos-32-caracteres-aqui"
JWT_REFRESH_SECRET="tu-super-secreto-refresh-jwt-de-al-menos-32-caracteres-aqui"
PORT=4000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

#### Frontend

```bash
cd ../frontend
copy .env.example .env
```

Edita `frontend/.env`:

```env
VITE_API_URL=http://localhost:4000/api
```

### 4. Instalar Dependencias

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 5. Configurar Prisma

```bash
cd backend
npx prisma generate
npx prisma db push
npm run seed
```

### 6. Iniciar la Aplicación

#### Opción A: Script automático (Windows)

```bash
.\run_all.bat
```

#### Opción B: Manual (2 terminales)

Terminal 1:

```bash
cd backend
npm run dev
```

Terminal 2:

```bash
cd frontend
npm run dev
```

### 7. Acceder a la Aplicación

- **Frontend:** <http://localhost:5173>
- **Backend API:** <http://localhost:4000/api>
- **API Docs (Swagger):** <http://localhost:4000/api/docs>
- **Health Check:** <http://localhost:4000/api/health>

## 👤 Usuarios de Prueba

### Administrador

- **Email:** `admin@example.local`
- **Contraseña:** `admin123`
- **Rol:** Admin (acceso completo)

### Usuario Operador

- **Email:** `operador@example.local`
- **Contraseña:** `user123`
- **Rol:** User (sin acceso al panel admin)

## 📁 Estructura del Proyecto

```text
gestion_profesionales/
├── backend/                      # Backend Node.js + Express + Prisma
│   ├── prisma/
│   │   └── schema.prisma         # Esquema de base de datos
│   ├── src/
│   │   ├── config/               # Configuración (env, logger)
│   │   ├── db/                   # Cliente Prisma
│   │   ├── middlewares/          # Auth, RBAC, validación, errores
│   │   ├── modules/              # Módulos REST API
│   │   │   └── auth/             # ✅ Autenticación completa
│   │   ├── utils/                # Utilidades (password, JWT, response)
│   │   ├── app.ts                # Configuración Express
│   │   ├── server.ts             # Servidor HTTP
│   │   └── index.ts              # Entry point
│   ├── scripts/
│   │   └── seed.ts               # Seed de datos de prueba
│   ├── uploads/                  # Archivos subidos
│   ├── .env.example              # Variables de entorno ejemplo
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/                     # Frontend React + Vite + TailwindCSS
│   ├── src/
│   │   ├── components/           # Componentes compartidos
│   │   │   ├── ProtectedRoute.tsx
│   │   │   └── AdminRoute.tsx
│   │   ├── contexts/             # Contextos React
│   │   │   └── AuthContext.tsx   # ✅ Autenticación global
│   │   ├── pages/                # Páginas
│   │   │   ├── Login.tsx         # ✅ Login completo
│   │   │   ├── Register.tsx      # 🔄 Placeholder
│   │   │   ├── Dashboard.tsx     # ✅ Dashboard completo
│   │   │   ├── Professionals/    # 🔄 Placeholders
│   │   │   ├── Jobs/             # 🔄 Placeholders
│   │   │   └── Admin/            # 🔄 Placeholders (CRUD)
│   │   ├── services/             # Servicios API
│   │   │   └── api.ts            # ✅ Cliente Axios con JWT refresh
│   │   ├── styles/
│   │   │   └── index.css         # Estilos globales + Tailwind
│   │   ├── App.tsx               # ✅ Routing completo
│   │   └── main.tsx              # Entry point
│   ├── .env.example
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── tsconfig.json
│
├── tests/                        # Tests E2E con Playwright
│   ├── api/                      # Tests de API
│   ├── functional/               # Tests E2E de flujos
│   ├── accessibility/            # Tests de accesibilidad
│   ├── security/                 # Tests de seguridad
│   ├── ux/                       # Tests de UX
│   └── unit/                     # Instrucciones para tests unitarios
│
├── construction_mgr.sql          # Script SQL inicial
├── run_all.bat                   # Script Windows para iniciar todo
├── playwright.config.ts          # Configuración Playwright
├── package.json                  # Dependencies de tests
├── .gitignore
├── SETUP_INSTRUCTIONS.md         # 📚 Guía detallada de instalación
└── README.md                     # Este archivo
```

## 🔐 Seguridad Implementada

- **Autenticación JWT** con tokens de acceso (15 min) y refresh (7 días)
- **Hash de contraseñas** con bcrypt (factor 12)
- **RBAC** (Role-Based Access Control) con middleware
- **Rate Limiting** (100 req/15min en endpoints de auth)
- **Helmet** para security headers
- **CORS** configurado
- **Validación de entrada** con Zod schemas
- **Logging** completo con Pino

## 📡 Endpoints API Disponibles

### Auth (✅ Implementado)

- `POST /api/auth/register` - Registrar usuario
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/refresh` - Renovar access token
- `POST /api/auth/logout` - Cerrar sesión

### Próximos Módulos (🔄 Por implementar)

- `GET /api/users` - Listar usuarios (admin)
- `GET /api/professions` - Listar profesiones
- `GET /api/professionals` - Listar profesionales con filtros
- `GET /api/professionals/:id` - Detalle de profesional
- `POST /api/professionals/:id/documents` - Subir documento
- `GET /api/jobs` - Listar trabajos
- `POST /api/jobs/:id/professionals` - Asignar profesional
- `GET /api/search/professionals` - Búsqueda avanzada

## 🧪 Testing

### Instalar Playwright (primera vez)

```bash
npx playwright install
```

### Ejecutar Tests

```bash
# Todos los tests
npm test

# Solo tests de API
npm run test:api

# Solo tests funcionales
npm run test:functional

# Solo tests de accesibilidad
npm run test:accessibility

# Solo tests de seguridad
npm run test:security

# UI interactiva
npm run test:ui

# Modo debug
npm run test:debug
```

### Tests Implementados

- ✅ **API:** Auth flow (register, login, refresh)
- ✅ **Funcional:** Job creation flow E2E
- ✅ **Accesibilidad:** Axe-core scans en páginas críticas
- ✅ **Seguridad:** RBAC, rate limiting, SQL injection prevention
- ✅ **UX:** Navegación, form validation

## 🗄️ Modelo de Datos

### Tablas Principales

- `roles` - Roles del sistema (Admin, User)
- `users` - Usuarios con autenticación
- `professions` - Tipos de profesiones (Pintor, Albañil, etc.)
- `professionals` - Profesionales con ubicación y tarifa
- `professional_professions` - Relación many-to-many con años de experiencia
- `jobs` - Trabajos/proyectos con presupuesto
- `job_professionals` - Asignación de profesionales a trabajos
- `professional_documents` - Documentos adjuntos
- `job_comments` - Comentarios en trabajos
- `professional_reviews` - Reseñas de profesionales
- `audit_logs` - Registro de auditoría

Ver esquema completo en: `backend/prisma/schema.prisma`

## 🛠️ Tecnologías Utilizadas

### Backend

- **Node.js** 18+
- **Express.js** - Framework web
- **TypeScript** - Tipado estático
- **Prisma** - ORM
- **MySQL** - Base de datos
- **JWT** - Autenticación
- **bcrypt** - Hash de contraseñas
- **Zod** - Validación de esquemas
- **Pino** - Logging
- **Helmet** - Security headers
- **Multer** - File uploads (preparado)
- **Swagger** - Documentación API

### Frontend

- **React** 18
- **Vite** - Build tool
- **TypeScript**
- **React Router** v6
- **TailwindCSS** - Estilos
- **Axios** - HTTP client
- **React Hook Form** - Formularios
- **Zod** - Validación

### Testing

- **Playwright** - Tests E2E, API, accesibilidad
- **Vitest** - Tests unitarios
- **axe-core** - Accesibilidad

## 📚 Documentación Adicional

- 📖 [Guía de Instalación Detallada](./SETUP_INSTRUCTIONS.md)
- 🔌 [Documentación API (Swagger)](http://localhost:4000/api/docs) (cuando el servidor esté activo)
- 🗄️ [Esquema Prisma](./backend/prisma/schema.prisma)

## 🚀 Próximos Pasos para Desarrollo

### 1. Implementar módulos backend

Crear los módulos REST API siguiendo el patrón del módulo `auth`:

```text
backend/src/modules/users/
  ├── users.schema.ts       # Zod schemas
  ├── users.controller.ts   # Controllers
  └── users.routes.ts       # Routes
```

Registrar rutas en `backend/src/app.ts`:

```typescript
import usersRoutes from './modules/users/users.routes';
app.use('/api/users', usersRoutes);
```

### 2. Implementar páginas frontend

Completar las páginas placeholder en `frontend/src/pages/`:

- Lista de profesionales con búsqueda y filtros
- Detalle de profesional con documentos y reviews
- Lista de trabajos con filtros de estado
- Detalle de trabajo con profesionales asignados
- Paneles CRUD de administración

### 3. Crear componentes compartidos

- `DataTable` - Tabla reutilizable con paginación
- `FileUpload` - Drag & drop de archivos
- `Layout` - Layout con navegación
- `Modal` - Modal reutilizable

### 4. Implementar file uploads

- Configurar Multer en backend
- Crear endpoint de subida de documentos
- Crear componente FileUpload en frontend

### 5. Añadir búsqueda avanzada

- Endpoint `/api/search/professionals` con filtros
- Interfaz de búsqueda en frontend con múltiples filtros

### 6. Completar tests

- Ajustar tests existentes a las funcionalidades implementadas
- Crear tests unitarios con Vitest
- Añadir más tests E2E para flujos completos

## 🐛 Solución de Problemas

Ver la sección completa en [SETUP_INSTRUCTIONS.md](./SETUP_INSTRUCTIONS.md#solución-de-problemas)

### Problemas Comunes

1. **Error de conexión a BD:** Verifica que MySQL en XAMPP esté activo
2. **JWT secrets muy cortos:** Deben tener al menos 32 caracteres en `.env`
3. **Puerto en uso:** Cambia el puerto en `backend/.env`
4. **Prisma Client no generado:** Ejecuta `npx prisma generate`

## 📝 Scripts Disponibles

### Backend

```bash
npm run dev         # Desarrollo con hot-reload
npm run build       # Compilar TypeScript
npm start           # Producción (requiere build)
npm run seed        # Poblar BD con datos de prueba
npm run migrate     # Ejecutar migraciones Prisma
npm test            # Tests unitarios (Vitest)
```

### Frontend

```bash
npm run dev         # Desarrollo con hot-reload
npm run build       # Build de producción
npm run preview     # Preview del build
npm run lint        # Linter ESLint
npm run format      # Formatear con Prettier
```

### Tests (raíz)

```bash
npm test            # Todos los tests Playwright
npm run test:ui     # UI interactiva de Playwright
npm run test:api    # Solo tests de API
```

## 📄 Licencia

Proyecto educativo para IES 2024-2026.

## 👥 Autor

Fran - Proyecto Intermodular IES

---

**Estado del Proyecto:** 🟡 En Desarrollo

- ✅ Infraestructura completa (backend + frontend)
- ✅ Autenticación y autorización
- 🔄 Módulos de negocio (profesionales, trabajos)
- 🔄 Páginas frontend completas
- ✅ Tests configurados

**Última actualización:** 2024
