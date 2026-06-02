# frontend_07_prompt.md — Vista de Registro

```
Actúa como un ingeniero frontend senior.

Genera únicamente el componente src/app/features/auth/register/ con:

1. Formulario reactivo con campos: name (required), email (required, email), password (required, minLength 6), confirmPassword (debe coincidir con password — usar validator personalizado), profileId (select con opciones CLIENTE y SOPORTE hardcodeadas por ahora).
2. Validación cruzada de contraseñas con un AbstractControl validator.
3. Al submit exitoso navega a /login con un query param ?registered=true.
4. Usa Angular Material para todos los controles.

No incluyas lógica de autenticación real; usa el mock.
```
