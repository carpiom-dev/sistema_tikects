# backend_02_prompt.md — Configuración TypeScript y Express base

```
Actúa como un ingeniero backend senior.

Dado que ya tenemos el proyecto Node.js inicializado con TypeScript y Express, genera únicamente los siguientes archivos de configuración:

1. tsconfig.json con: target ES2020, experimentalDecorators y emitDecoratorMetadata en true, strict mode, outDir ./dist, rootDir ./src.
2. src/config/database.ts: configuración de DataSource de TypeORM para PostgreSQL, leyendo host, port, user, password y database desde variables de entorno.
3. src/app.ts: instancia de Express con middleware de JSON, CORS básico y un health-check GET /api/health que retorna { status: "ok" }.
4. src/index.ts: punto de entrada que importa DataSource, inicializa la conexión y levanta el servidor en el puerto de la variable de entorno PORT.
5. .env.example con todas las variables requeridas (DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, PORT, JWT_SECRET).

No incluyas entidades, rutas ni lógica de negocio todavía.
```
