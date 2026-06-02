# backend_13_prompt.md — Tests de integración (supertest)

```
Actúa como un ingeniero de QA senior con experiencia en supertest y Jest.

Genera únicamente el archivo src/tests/auth.integration.test.ts con pruebas de integración para los endpoints POST /api/register y POST /api/login usando supertest. Sigue estas reglas:

- Usa una base de datos de test (configura la conexión desde variables de entorno TEST_DB_*).
- Limpia la tabla users antes de cada suite con beforeAll/afterAll.
- Casos obligatorios:
  1. Registro exitoso retorna 201 y no expone el campo password.
  2. Registro con email duplicado retorna 409.
  3. Login exitoso retorna 200 con un campo token (string).
  4. Login con contraseña incorrecta retorna 401.
- No incluyas tests de tickets en este archivo.
```