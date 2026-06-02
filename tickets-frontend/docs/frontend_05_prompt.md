# frontend_05_prompt.md — AuthGuard y RoleGuard

```
Actúa como un ingeniero frontend senior.

Genera únicamente los siguientes guards en src/app/core/guards/:

1. auth.guard.ts: verifica si existe un token válido en localStorage. Si no hay token, redirige a /login. Implementa como función canActivate (estilo funcional de Angular 16+).
2. role.guard.ts: recibe via ActivatedRouteSnapshot.data.roles un array de perfiles permitidos, decodifica el JWT para extraer el profileName y verifica si está incluido. Si no coincide, redirige a /unauthorized.

No toques rutas ni componentes.
```
