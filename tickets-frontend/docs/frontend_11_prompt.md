# frontend_11_prompt.md — Layout principal y navegación


```
Actúa como un ingeniero frontend senior.

Genera únicamente el componente src/app/shared/layout/main-layout/ con:

1. Sidebar usando MatSidenav con los links de navegación: Tickets, Perfiles, Módulos, Opciones.
2. Toolbar superior con el nombre del usuario logueado (del token JWT) y un botón "Cerrar sesión" que limpia localStorage y navega a /login.
3. El sidebar debe ocultarse automáticamente en mobile y mostrar un ícono de hamburguesa en el toolbar.
4. Aplica este layout como shell en el AppRoutingModule usando un componente padre con <router-outlet>.

No modifiques las vistas de features todavía.
```
