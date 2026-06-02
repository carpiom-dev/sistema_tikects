# backend_05_prompt.md — Repositorios (capa de acceso a datos)

```
Actúa como un ingeniero backend senior.

Genera únicamente los repositorios de acceso a datos usando TypeORM para las entidades Ticket y User. Cada repositorio debe ubicarse en src/repositories/ y seguir estas reglas:

- Extender el Repository de TypeORM usando dataSource.getRepository(Entity).
- Exponer solo los métodos necesarios: findAll, findById, create, update, delete para User; findAll (con filtro opcional por status), findById, create, updateStatus para Ticket.
- No incluir lógica de negocio ni validaciones de permisos.
- Tipar todos los parámetros y retornos con los modelos TypeORM generados previamente.

No generes controladores ni servicios todavía.
```