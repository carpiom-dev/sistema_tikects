# backend_07_prompt.md — Middleware de autenticación JWT

```
Actúa como un ingeniero backend senior.

Genera únicamente el archivo src/middlewares/auth.middleware.ts con:

1. Una función middleware de Express que:
   - Extrae el token del header Authorization: Bearer <token>.
   - Verifica el token con jsonwebtoken usando JWT_SECRET.
   - Si es válido, adjunta el payload decodificado a req.user y llama a next().
   - Si falta el token retorna 401. Si es inválido o expirado retorna 403.
2. Un middleware de autorización por perfil: requireProfile(...profileNames: string[]) que verifica req.user.profileId contra los perfiles permitidos y retorna 403 si no coincide.

No incluyas rutas ni controladores todavía.
```