# backend_10_prompt.md — Rutas y ensamblaje del router


```
Actúa como un ingeniero backend senior.

Genera únicamente los archivos de rutas en src/routes/:

1. auth.routes.ts: POST /register y POST /login apuntando a los controladores de auth.
2. ticket.routes.ts: aplica authMiddleware a todas las rutas; aplica requireProfile donde corresponda según la lógica definida.
3. index.ts en src/routes/: ensambla todos los routers bajo el prefijo /api.

Finalmente actualiza src/app.ts para importar el router principal y montarlo.

No modifiques controladores ni servicios.
```