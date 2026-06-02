# 🎫 Tickets Backend

API REST para un sistema de gestión de tickets de soporte técnico. Construida con **Node.js**, **Express**, **TypeORM** y **PostgreSQL**.

---

## 📋 Requisitos previos

| Herramienta | Versión mínima |
|-------------|---------------|
| Node.js     | 18.x          |
| npm         | 9.x           |
| PostgreSQL  | 14.x          |

---

## 🚀 Instalación

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd tickets-backend
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

```bash
cp .env.example .env
```

Edita `.env` con tus credenciales de PostgreSQL:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=tu_contraseña
DB_NAME=tickets_db
PORT=3000
JWT_SECRET=cambia_esto_en_produccion
```

### 4. Crear la base de datos y el esquema

```bash
# Crear la base de datos (si no existe)
createdb tickets_db

# Ejecutar el script de schema
psql -U postgres -d tickets_db -f db/schema.sql
```

Esto creará todas las tablas, índices, y los datos iniciales (3 perfiles + 1 usuario admin).

> **Usuario admin de prueba:**
> - Email: `admin@tickets.com`
> - Contraseña: `Admin123!`

---

## ⚡ Ejecución

### Desarrollo

```bash
npm run dev
```

Inicia el servidor con `ts-node-dev` y recarga automática en `http://localhost:3000`.

### Producción

```bash
npm run build
npm start
```

Compila TypeScript a JavaScript en `dist/` y ejecuta con Node.js.

---

## 🧪 Tests

```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests con reporte de cobertura
npm run test:coverage
```

El umbral mínimo de cobertura está configurado en **80%** para branches, functions, lines y statements.

---

## 📡 Endpoints de la API

### Health Check

| Método | Ruta            | Auth | Descripción            |
|--------|-----------------|------|------------------------|
| GET    | `/api/health`   | No   | Estado del servidor    |

### Autenticación (`/api/auth`)

| Método | Ruta                  | Auth | Descripción                                   |
|--------|-----------------------|------|-----------------------------------------------|
| POST   | `/api/auth/register`  | No   | Registrar nuevo usuario                       |
| POST   | `/api/auth/login`     | No   | Iniciar sesión y obtener JWT                  |

### Tickets (`/api/tickets`)

| Método | Ruta                        | Auth           | Descripción                                  |
|--------|-----------------------------|----------------|----------------------------------------------|
| GET    | `/api/tickets`              | JWT            | Listar tickets (filtro opcional `?status=`)   |
| POST   | `/api/tickets`              | JWT + CLIENTE  | Crear un nuevo ticket                        |
| GET    | `/api/tickets/:id`          | JWT            | Obtener detalle de un ticket                 |
| PATCH  | `/api/tickets/:id/status`   | JWT + SOPORTE  | Cambiar estado de un ticket                  |

### Notas sobre autenticación

- Enviar el token en el header: `Authorization: Bearer <token>`
- Los perfiles disponibles son: **ADMIN**, **SOPORTE**, **CLIENTE**
- Los estados válidos para tickets son: `OPEN`, `IN_PROGRESS`, `RESOLVED`, `REJECTED`

---

## 📁 Estructura del proyecto

```
tickets-backend/
├── src/
│   ├── config/          # Configuración de base de datos (TypeORM)
│   ├── controllers/     # Controladores HTTP
│   ├── middlewares/      # Auth JWT y manejo de errores
│   ├── models/          # Entidades TypeORM
│   ├── repositories/    # Capa de acceso a datos
│   ├── routes/          # Definición de rutas Express
│   ├── services/        # Lógica de negocio
│   ├── tests/           # Tests unitarios e integración
│   ├── app.ts           # Instancia Express
│   └── index.ts         # Punto de entrada
├── db/
│   └── schema.sql       # Script DDL de PostgreSQL
├── .env.example         # Variables de entorno de ejemplo
├── jest.config.js       # Configuración de Jest
├── tsconfig.json        # Configuración de TypeScript
└── package.json         # Dependencias y scripts
```

---

## 📜 Scripts disponibles

| Script              | Comando                                  | Descripción                        |
|---------------------|------------------------------------------|------------------------------------|
| `npm run dev`       | `ts-node-dev --respawn src/index.ts`     | Servidor de desarrollo con recarga |
| `npm run build`     | `tsc`                                    | Compilar TypeScript                |
| `npm start`         | `node dist/index.js`                     | Servidor en producción             |
| `npm test`          | `jest`                                   | Ejecutar tests                     |
| `npm run test:coverage` | `jest --coverage`                    | Tests con reporte de cobertura     |

---

## 📄 Licencia

ISC
