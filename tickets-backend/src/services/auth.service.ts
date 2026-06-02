import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { UserRepository } from "../repositories/user.repository";
import { User } from "../models/User";

export interface AuthTokenPayload {
  userId: string;
  profileId: string;
}

export interface LoginResult {
  token: string;
  user: Omit<User, "password">;
}

export class AuthService {
  private userRepository: UserRepository;
  private jwtSecret: string;

  constructor(userRepository: UserRepository) {
    this.userRepository = userRepository;
    this.jwtSecret = process.env.JWT_SECRET || "change_me_in_production";
  }

  async register(
    name: string,
    email: string,
    password: string,
    profileId: string
  ): Promise<Omit<User, "password">> {
    // Verificar que el email no exista
    const existing = await this.userRepository.findByEmail(email);
    if (existing) {
      const error = new Error("El email ya está registrado");
      (error as any).statusCode = 409;
      throw error;
    }

    // Hashear contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    // Crear usuario
    const user = await this.userRepository.create({
      name,
      email,
      password: hashedPassword,
      profileId,
    });

    // Retornar sin contraseña
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword as Omit<User, "password">;
  }

  async login(email: string, password: string): Promise<LoginResult> {
    // Buscar usuario por email
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      const error = new Error("Credenciales inválidas");
      (error as any).statusCode = 401;
      throw error;
    }

    // Comparar contraseña
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      const error = new Error("Credenciales inválidas");
      (error as any).statusCode = 401;
      throw error;
    }

    // Generar JWT
    const payload: AuthTokenPayload = {
      userId: user.id,
      profileId: user.profileId,
    };

    const token = jwt.sign(payload, this.jwtSecret, { expiresIn: "8h" });

    // Retornar token y usuario sin contraseña
    const { password: _, ...userWithoutPassword } = user;

    return {
      token,
      user: userWithoutPassword as Omit<User, "password">,
    };
  }
}
