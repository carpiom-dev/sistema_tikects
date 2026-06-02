import { Router } from "express";
import { authenticateToken, requireProfile } from "../middlewares/auth.middleware";
import {
  getAllTicketsController,
  createTicketController,
  getTicketByIdController,
  updateTicketStatusController,
} from "../controllers/ticket.controller";

const router = Router();

// Todas las rutas de tickets requieren autenticación
router.use(authenticateToken);

// GET /api/tickets — listar tickets (cualquier usuario autenticado)
router.get("/", getAllTicketsController);

// POST /api/tickets — crear ticket (solo CLIENTE)
router.post("/", requireProfile("CLIENTE"), createTicketController);

// GET /api/tickets/:id — detalle de ticket (cualquier usuario autenticado)
router.get("/:id", getTicketByIdController);

// PATCH /api/tickets/:id/status — cambiar status (solo SOPORTE)
router.patch("/:id/status", requireProfile("SOPORTE"), updateTicketStatusController);

export default router;
