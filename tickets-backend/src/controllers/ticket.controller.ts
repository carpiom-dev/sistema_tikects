import { Request, Response, NextFunction } from "express";
import { TicketService } from "../services/ticket.service";
import { TicketRepository } from "../repositories/ticket.repository";
import { TicketStatus } from "../models/Ticket";
import { UserRepository } from "../repositories/user.repository";

const ticketService = new TicketService(new TicketRepository());
const userRepository = new UserRepository();

/**
 * GET / — Lista todos los tickets, con filtro opcional por status.
 */
export async function getAllTicketsController(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const status = req.query.status as TicketStatus | undefined;
    const tickets = await ticketService.getAllTickets(
      status ? { status } : undefined
    );
    res.status(200).json({ tickets });
  } catch (error) {
    next(error);
  }
}

/**
 * POST / — Crea un ticket (requiere perfil CLIENTE).
 */
export async function createTicketController(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { title, description, priority } = req.body;

    if (!title || !description || !priority) {
      res.status(400).json({
        message: "Campos requeridos: title, description, priority",
      });
      return;
    }

    const userId = req.user!.userId;
    const ticket = await ticketService.createTicket(
      userId,
      title,
      description,
      priority
    );

    res.status(201).json({ ticket });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /:id — Obtiene un ticket por su ID.
 */
export async function getTicketByIdController(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = req.params.id as string;
    const ticket = await ticketService.getTicketById(id);
    res.status(200).json({ ticket });
  } catch (error) {
    next(error);
  }
}

/**
 * PATCH /:id/status — Cambia el status de un ticket (requiere perfil SOPORTE).
 */
export async function updateTicketStatusController(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { status } = req.body;

    if (!status) {
      res.status(400).json({ message: "Campo requerido: status" });
      return;
    }

    // Obtener el nombre del perfil del usuario autenticado
    const user = await userRepository.findById(req.user!.userId);
    const profileName = user?.profile?.name || "";

    const id = req.params.id as string;
    const ticket = await ticketService.updateTicketStatus(
      id,
      status as TicketStatus,
      profileName
    );

    res.status(200).json({ ticket });
  } catch (error) {
    next(error);
  }
}
