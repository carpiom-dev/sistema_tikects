import { Request, Response, NextFunction } from "express";

interface AppError extends Error {
  statusCode?: number;
}

/**
 * Manejador de errores centralizado.
 * Captura todos los errores pasados a next(err) en los controladores.
 *
 * - Usa err.statusCode si existe, sino 500.
 * - Formato de respuesta: { status: "error", message: "..." }
 * - En producción no expone el stack trace.
 */
export function errorHandler(
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Error interno del servidor";

  // Log del error en servidor (siempre)
  console.error(`[ERROR ${statusCode}] ${message}`);
  if (process.env.NODE_ENV !== "production") {
    console.error(err.stack);
  }

  res.status(statusCode).json({
    status: "error",
    message,
    ...(process.env.NODE_ENV !== "production" && { stack: err.stack }),
  });
}
