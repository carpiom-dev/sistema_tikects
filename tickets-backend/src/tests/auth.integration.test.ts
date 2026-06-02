import request from "supertest";
import app from "../app";
import { UserRepository } from "../repositories/user.repository";
import bcrypt from "bcryptjs";

// ─────────────────────────────────────────────────────
// Mock del repositorio de usuarios para evitar
// dependencia de una base de datos real en CI.
// ─────────────────────────────────────────────────────
const usersStore: any[] = [];

jest.spyOn(UserRepository.prototype, "findByEmail").mockImplementation(
  async (email: string) => {
    return usersStore.find((u) => u.email === email) || null;
  }
);

jest.spyOn(UserRepository.prototype, "create").mockImplementation(
  (async (data: any) => {
    const user = {
      id: "test-user-" + Date.now(),
      name: data.name,
      email: data.email,
      password: data.password,
      profileId: data.profileId,
      profile: { id: data.profileId, name: "CLIENTE" },
    };
    usersStore.push(user);
    return user;
  }) as any
);

const VALID_PROFILE_ID = "a0000000-0000-0000-0000-000000000003";

describe("Auth Integration — /api/auth", () => {
  beforeEach(() => {
    usersStore.length = 0;
  });

  // ─────────────────────────────────────────────────────
  // POST /api/auth/register
  // ─────────────────────────────────────────────────────
  describe("POST /api/auth/register", () => {
    const validPayload = {
      name: "Usuario Test",
      email: "test@example.com",
      password: "Password123!",
      profileId: VALID_PROFILE_ID,
    };

    it("debe retornar 201 y no exponer el campo password en un registro exitoso", async () => {
      const res = await request(app)
        .post("/api/auth/register")
        .send(validPayload)
        .expect(201);

      expect(res.body.user).toBeDefined();
      expect(res.body.user.name).toBe(validPayload.name);
      expect(res.body.user.email).toBe(validPayload.email);
      expect(res.body.user.password).toBeUndefined();
    });

    it("debe retornar 409 cuando el email ya está registrado", async () => {
      // Primer registro
      await request(app)
        .post("/api/auth/register")
        .send(validPayload)
        .expect(201);

      // Segundo registro con el mismo email
      const res = await request(app)
        .post("/api/auth/register")
        .send(validPayload)
        .expect(409);

      expect(res.body.status).toBe("error");
      expect(res.body.message).toContain("email");
    });

    it("debe retornar 400 si faltan campos requeridos", async () => {
      const res = await request(app)
        .post("/api/auth/register")
        .send({ name: "Solo nombre" })
        .expect(400);

      expect(res.body.message).toContain("requeridos");
    });
  });

  // ─────────────────────────────────────────────────────
  // POST /api/auth/login
  // ─────────────────────────────────────────────────────
  describe("POST /api/auth/login", () => {
    beforeEach(async () => {
      // Crear un usuario previamente para las pruebas de login
      const hashedPassword = await bcrypt.hash("Password123!", 10);
      usersStore.push({
        id: "login-test-user",
        name: "Login User",
        email: "login@example.com",
        password: hashedPassword,
        profileId: VALID_PROFILE_ID,
        profile: { id: VALID_PROFILE_ID, name: "CLIENTE" },
      });
    });

    it("debe retornar 200 con un campo token en un login exitoso", async () => {
      const res = await request(app)
        .post("/api/auth/login")
        .send({ email: "login@example.com", password: "Password123!" })
        .expect(200);

      expect(res.body.token).toBeDefined();
      expect(typeof res.body.token).toBe("string");
      expect(res.body.token.split(".")).toHaveLength(3); // formato JWT: header.payload.signature
      expect(res.body.user).toBeDefined();
      expect(res.body.user.password).toBeUndefined();
    });

    it("debe retornar 401 con contraseña incorrecta", async () => {
      const res = await request(app)
        .post("/api/auth/login")
        .send({ email: "login@example.com", password: "WrongPassword" })
        .expect(401);

      expect(res.body.status).toBe("error");
      expect(res.body.message).toContain("inválidas");
    });

    it("debe retornar 401 con email inexistente", async () => {
      const res = await request(app)
        .post("/api/auth/login")
        .send({ email: "noexiste@example.com", password: "Password123!" })
        .expect(401);

      expect(res.body.status).toBe("error");
    });

    it("debe retornar 400 si faltan campos requeridos", async () => {
      const res = await request(app)
        .post("/api/auth/login")
        .send({ email: "login@example.com" })
        .expect(400);

      expect(res.body.message).toContain("requeridos");
    });
  });
});
