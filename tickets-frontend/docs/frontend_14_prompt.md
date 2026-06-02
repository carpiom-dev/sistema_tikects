# frontend_14_prompt.md — Tests unitarios de AuthService y LoginComponent

```
Actúa como un ingeniero de QA senior especialista en Angular Testing.

Genera dos archivos de test separados:

1. src/app/core/services/auth.service.spec.ts:
   - Mock de HttpClient.
   - Test: login exitoso guarda el token en localStorage.
   - Test: login fallido lanza un error observable.

2. src/app/features/auth/login/login.component.spec.ts:
   - Test: el formulario es inválido si email o password están vacíos.
   - Test: el formulario es inválido si el email no tiene formato correcto.
   - Test: submit con formulario válido llama a AuthService.login() una vez.

Cada archivo debe ser independiente y no depender de implementaciones reales.
```
