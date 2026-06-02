# backend_08_prompt.md — Controlador de autenticación

```
Actúa como un ingeniero backend senior.

Genera únicamente el archivo src/controllers/auth.controller.ts con:

1. Función registerController(req, res, next): valida que req.body contenga name, email, password y profileId (retorna 400 si falta alguno), llama a AuthService.register y retorna 201 con el usuario creado (sin el campo password).
2. Función loginController(req, res, next): valida que req.body contenga email y password, llama a AuthService.login y retorna 200 con { token }.
3. Usa try/catch y pasa los errores a next(err) para el manejador centralizado.

El controlador no debe contener lógica de negocio directa.
No generes rutas todavía.
```