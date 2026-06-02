# backend_06_prompt.md — Servicio de autenticación (JWT)


```
Actúa como un ingeniero backend senior especialista en seguridad.

Genera únicamente el archivo src/services/auth.service.ts con la siguiente lógica:

1. Método register(name, email, password, profileId): hashea la contraseña con bcryptjs (salt 10), verifica que el email no exista (lanza error 409 si existe), crea y persiste el usuario usando el repositorio de User.
2. Método login(email, password): busca el usuario por email (lanza error 401 si no existe), compara la contraseña con bcrypt.compare, genera y retorna un JWT firmado con JWT_SECRET que incluya { userId, profileId } y expire en 8h.
3. El servicio debe recibir el UserRepository por inyección (parámetro del constructor).

No generes controladores ni rutas todavía.
```