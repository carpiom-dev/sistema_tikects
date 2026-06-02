import { Request, Response, NextFunction } from "express";
import { AuthService } from "../services/auth.service";
import { UserRepository } from "../repositories/user.repository";

const authService = new AuthService(new UserRepository());

export async function registerController(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { name, email, password, profileId } = req.body;

    // Validación de campos requeridos
    if (!name || !email || !password || !profileId) {
      res.status(400).json({
        message: "Campos requeridos: name, email, password, profileId",
      });
      return;
    }

    const user = await authService.register(name, email, password, profileId);

    res.status(201).json({ user });
  } catch (error) {
    next(error);
  }
}

export async function loginController(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { email, password } = req.body;

    // Validación de campos requeridos
    if (!email || !password) {
      res.status(400).json({
        message: "Campos requeridos: email, password",
      });
      return;
    }

    const result = await authService.login(email, password);

    res.status(200).json({ token: result.token, user: result.user });
  } catch (error) {
    next(error);
  }
}
