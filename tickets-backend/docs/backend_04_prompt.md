# backend_04_prompt.md — Script SQL de base de datos (MER)


```
Actúa como un DBA experto en PostgreSQL.

Basándote en el siguiente esquema de entidades (profiles, modules, options, profile_options, users, tickets, comments, assignments), genera únicamente un archivo db/schema.sql con:

1. CREATE TABLE para cada entidad en el orden correcto (respetando dependencias de FK).
2. Todos los campos con sus tipos correctos (UUID como tipo de PK, ENUM para el status de tickets).
3. Constraints de FK con ON DELETE CASCADE donde corresponda.
4. Índices en los campos más consultados: user_id y status en tickets, ticket_id en comments.
5. Un bloque de INSERT iniciales con: 3 perfiles (ADMIN, SOPORTE, CLIENTE) y 1 usuario ADMIN de prueba.

No incluyas lógica de aplicación ni TypeORM.
```