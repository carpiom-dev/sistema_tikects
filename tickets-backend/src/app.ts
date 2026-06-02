import express, { Request, Response } from "express";
import cors from "cors";
import apiRouter from "./routes";
import { errorHandler } from "./middlewares/error.middleware";

const app = express();

// Middlewares globales
app.use(cors());
app.use(express.json());

// Health-check
app.get("/api/health", (_req: Request, res: Response) => {
  res.json({ status: "ok" });
});

// Router principal bajo /api
app.use("/api", apiRouter);

// Manejador de errores centralizado (debe ir al final)
app.use(errorHandler);

export default app;
