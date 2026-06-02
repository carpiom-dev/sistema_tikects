import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AuthTokenPayload } from "../services/auth.service";

// Extender la interfaz Request de Express
declare global {
  namespace Express {
    interface Request {
      user?: AuthTokenPayload;
    }
  }
}

/**
 * Middleware que verifica el JWT del header Authorization.
 * - 401 si no hay token.
 * - 403 si el token es inválido o expirado.
 * - Adjunta el payload decodificado a req.user si es válido.
 */
export function authenticateToken(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ message: "Token de autenticación requerido" });
    return;
  }

  const token = authHeader.split(" ")[1];
  const jwtSecret = process.env.JWT_SECRET || "change_me_in_production";

  try {
    const decoded = jwt.verify(token, jwtSecret) as AuthTokenPayload;
    req.user = decoded;
    next();
  } catch (error) {
    res.status(403).json({ message: "Token inválido o expirado" });
    return;
  }
}

/**
 * Middleware de autorización por perfil.
 * Verifica que el profileId del usuario autenticado esté en la lista permitida.
 * Retorna 403 si no tiene el perfil requerido.
 *
 * Uso: requireProfile("ADMIN", "SOPORTE")
 */
export function requireProfile(...allowedProfileIds: string[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ message: "No autenticado" });
      return;
    }

    if (!allowedProfileIds.includes(req.user.profileId)) {
      res.status(403).json({ message: "No tiene permisos para esta acción" });
      return;
    }

    next();
  };
}
