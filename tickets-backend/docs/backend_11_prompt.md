# backend_11_prompt.md — Manejador de errores centralizado

```
Actúa como un ingeniero backend senior.

Genera únicamente el archivo src/middlewares/error.middleware.ts con:

1. Una función de middleware de Express de 4 parámetros (err, req, res, next).
2. Si el error tiene una propiedad statusCode, úsala; si no, usa 500.
3. Responde siempre con el formato: { "status": "error", "message": "<mensaje>" }.
4. En entorno de producción (NODE_ENV=production) no expongas el stack trace.

Luego indica (solo el fragmento) cómo registrarlo al final de src/app.ts.
```