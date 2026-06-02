# frontend_06_prompt.md — Vista de Login

```
Actúa como un ingeniero frontend senior con habilidades de UI/UX.

Genera únicamente el componente src/app/features/auth/login/login.component.ts y su template login.component.html con:

1. Formulario reactivo con campos: email (required, email validator) y password (required, minLength 6).
2. Muestra mensajes de error inline bajo cada campo cuando está touched e inválido.
3. Al submit llama a AuthService.login(); si es exitoso guarda el token en localStorage y navega a /tickets; si falla muestra un mensaje de error global.
4. Incluye un link "¿No tienes cuenta? Regístrate" que navega a /register.
5. Diseño responsive usando Angular Material (MatFormField, MatButton, MatCard).

No generes el servicio real; usa el mock generado previamente.
```
