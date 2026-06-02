# frontend_04_prompt.md — JWT Interceptor

```
Actúa como un ingeniero frontend senior especialista en Angular.

Genera únicamente el archivo src/app/core/interceptors/auth.interceptor.ts con:

1. Un HttpInterceptor que lea el token del localStorage bajo la clave 'auth_token'.
2. Si existe, clona la request y agrega el header Authorization: Bearer <token>.
3. Si la respuesta retorna 401, llama a AuthService.logout() y redirige a /login usando Router.

Registra el interceptor en el providers del app.config.ts usando provideHttpClient(withInterceptors([...])).
No modifiques componentes ni servicios.
```
