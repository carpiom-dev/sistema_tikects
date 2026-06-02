# backend_03_prompt.md — Entidades TypeORM

```
Actúa como un ingeniero backend senior especialista en TypeORM.

Genera únicamente las entidades TypeORM en TypeScript para las siguientes tablas. Cada entidad debe ir en su propio archivo dentro de src/models/:

1. Profile (profiles): id (uuid, PK), name (varchar, unique), description (varchar, nullable), created_at, updated_at.
2. Module (modules): id (uuid, PK), name (varchar), description (varchar, nullable), active (boolean, default true).
3. Option (options): id (uuid, PK), module_id (FK → modules), name, path, icon.
4. ProfileOption (profile_options): id (uuid, PK), profile_id (FK → profiles), option_id (FK → options).
5. User (users): id (uuid, PK), name, email (unique), password (varchar), profile_id (FK → profiles).
6. Ticket (tickets): id (uuid, PK), title, description (text), status (enum: OPEN | IN_PROGRESS | RESOLVED | REJECTED, default OPEN), priority (varchar), created_at, updated_at, user_id (FK → users), assigned_to (FK → users, nullable).
7. Comment (comments): id (uuid, PK), content (text), created_at, user_id (FK → users), ticket_id (FK → tickets).
8. Assignment (assignments): id (uuid, PK), user_id (FK → users), ticket_id (FK → tickets), assigned_at.

Usa decoradores de TypeORM (@Entity, @Column, @PrimaryGeneratedColumn, @ManyToOne, @CreateDateColumn, @UpdateDateColumn).
No incluyas seeders, migraciones ni lógica de negocio todavía.
```