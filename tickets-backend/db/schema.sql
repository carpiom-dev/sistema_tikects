-- ============================================================
-- tickets_db — Schema SQL
-- Generado para PostgreSQL 14+
-- ============================================================

-- Limpiar objetos previos si existen
DROP TABLE IF EXISTS assignments CASCADE;
DROP TABLE IF EXISTS comments CASCADE;
DROP TABLE IF EXISTS tickets CASCADE;
DROP TABLE IF EXISTS profile_options CASCADE;
DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS options CASCADE;
DROP TABLE IF EXISTS modules CASCADE;
DROP TABLE IF EXISTS profiles CASCADE;
DROP TYPE IF EXISTS ticket_status;

-- ============================================================
-- Extensiones
-- ============================================================
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- Tipos ENUM
-- ============================================================
CREATE TYPE ticket_status AS ENUM ('OPEN', 'IN_PROGRESS', 'RESOLVED', 'REJECTED');

-- ============================================================
-- 1. profiles
-- ============================================================
CREATE TABLE profiles (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name        VARCHAR(100) NOT NULL UNIQUE,
    description VARCHAR(255),
    created_at  TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMP NOT NULL DEFAULT NOW()
);

-- ============================================================
-- 2. modules
-- ============================================================
CREATE TABLE modules (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name        VARCHAR(100) NOT NULL,
    description VARCHAR(255),
    active      BOOLEAN NOT NULL DEFAULT TRUE
);

-- ============================================================
-- 3. options (depende de modules)
-- ============================================================
CREATE TABLE options (
    id        UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    module_id UUID NOT NULL,
    name      VARCHAR(100) NOT NULL,
    path      VARCHAR(255) NOT NULL,
    icon      VARCHAR(100) NOT NULL,

    CONSTRAINT fk_options_module
        FOREIGN KEY (module_id) REFERENCES modules(id) ON DELETE CASCADE
);

-- ============================================================
-- 4. profile_options (depende de profiles, options)
-- ============================================================
CREATE TABLE profile_options (
    id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    profile_id UUID NOT NULL,
    option_id  UUID NOT NULL,

    CONSTRAINT fk_profile_options_profile
        FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE,
    CONSTRAINT fk_profile_options_option
        FOREIGN KEY (option_id) REFERENCES options(id) ON DELETE CASCADE,

    CONSTRAINT uq_profile_option UNIQUE (profile_id, option_id)
);

-- ============================================================
-- 5. users (depende de profiles)
-- ============================================================
CREATE TABLE users (
    id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name       VARCHAR(150) NOT NULL,
    email      VARCHAR(255) NOT NULL UNIQUE,
    password   VARCHAR(255) NOT NULL,
    profile_id UUID NOT NULL,

    CONSTRAINT fk_users_profile
        FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE
);

-- ============================================================
-- 6. tickets (depende de users)
-- ============================================================
CREATE TABLE tickets (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title       VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    status      ticket_status NOT NULL DEFAULT 'OPEN',
    priority    VARCHAR(50) NOT NULL,
    created_at  TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMP NOT NULL DEFAULT NOW(),
    user_id     UUID NOT NULL,
    assigned_to UUID,

    CONSTRAINT fk_tickets_user
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_tickets_assigned_to
        FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE SET NULL
);

-- ============================================================
-- 7. comments (depende de users, tickets)
-- ============================================================
CREATE TABLE comments (
    id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    content    TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    user_id    UUID NOT NULL,
    ticket_id  UUID NOT NULL,

    CONSTRAINT fk_comments_user
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_comments_ticket
        FOREIGN KEY (ticket_id) REFERENCES tickets(id) ON DELETE CASCADE
);

-- ============================================================
-- 8. assignments (depende de users, tickets)
-- ============================================================
CREATE TABLE assignments (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id     UUID NOT NULL,
    ticket_id   UUID NOT NULL,
    assigned_at TIMESTAMP NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_assignments_user
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_assignments_ticket
        FOREIGN KEY (ticket_id) REFERENCES tickets(id) ON DELETE CASCADE
);

-- ============================================================
-- Índices para consultas frecuentes
-- ============================================================
CREATE INDEX idx_tickets_user_id    ON tickets(user_id);
CREATE INDEX idx_tickets_status     ON tickets(status);
CREATE INDEX idx_tickets_assigned   ON tickets(assigned_to);
CREATE INDEX idx_comments_ticket_id ON comments(ticket_id);
CREATE INDEX idx_assignments_ticket ON assignments(ticket_id);
CREATE INDEX idx_users_email        ON users(email);

-- ============================================================
-- Datos iniciales
-- ============================================================

-- Perfiles base
INSERT INTO profiles (id, name, description) VALUES
    ('a0000000-0000-0000-0000-000000000001', 'ADMIN',   'Administrador del sistema con acceso total'),
    ('a0000000-0000-0000-0000-000000000002', 'SOPORTE', 'Agente de soporte técnico'),
    ('a0000000-0000-0000-0000-000000000003', 'CLIENTE', 'Usuario cliente que crea tickets');

-- Usuario ADMIN de prueba
-- Contraseña: Admin123! (hash bcrypt con 10 rounds)
INSERT INTO users (id, name, email, password, profile_id) VALUES
    (
        'b0000000-0000-0000-0000-000000000001',
        'Administrador',
        'admin@tickets.com',
        '$2a$10$X7UrE2J6LmLQkGYqX7MxZeYvGqHkWJhVlGRfOJLqSjV5xUJYzXKmO',
        'a0000000-0000-0000-0000-000000000001'
    );
