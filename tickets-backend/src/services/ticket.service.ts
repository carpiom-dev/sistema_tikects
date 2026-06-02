import { TicketRepository } from "../repositories/ticket.repository";
import { Ticket, TicketStatus } from "../models/Ticket";

const VALID_TARGET_STATUSES: TicketStatus[] = [
  TicketStatus.IN_PROGRESS,
  TicketStatus.RESOLVED,
  TicketStatus.REJECTED,
];

export class TicketService {
  private ticketRepository: TicketRepository;

  constructor(ticketRepository: TicketRepository) {
    this.ticketRepository = ticketRepository;
  }

  async createTicket(
    userId: string,
    title: string,
    description: string,
    priority: string
  ): Promise<Ticket> {
    return this.ticketRepository.create({
      userId,
      title,
      description,
      priority,
      status: TicketStatus.OPEN,
    });
  }

  async getAllTickets(filters?: { status?: TicketStatus }): Promise<Ticket[]> {
    return this.ticketRepository.findAll(filters?.status);
  }

  async getTicketById(id: string): Promise<Ticket> {
    const ticket = await this.ticketRepository.findById(id);
    if (!ticket) {
      const error = new Error("Ticket no encontrado");
      (error as any).statusCode = 404;
      throw error;
    }
    return ticket;
  }

  async updateTicketStatus(
    id: string,
    newStatus: TicketStatus,
    requestingUserProfileName: string
  ): Promise<Ticket> {
    // Solo SOPORTE puede cambiar el status
    if (requestingUserProfileName !== "SOPORTE") {
      const error = new Error(
        "Solo el perfil SOPORTE puede cambiar el estado de un ticket"
      );
      (error as any).statusCode = 403;
      throw error;
    }

    // Validar que el status destino sea válido
    if (!VALID_TARGET_STATUSES.includes(newStatus)) {
      const error = new Error(
        `Estado no válido. Estados permitidos: ${VALID_TARGET_STATUSES.join(", ")}`
      );
      (error as any).statusCode = 400;
      throw error;
    }

    // Verificar que el ticket exista
    await this.getTicketById(id);

    const updated = await this.ticketRepository.updateStatus(id, newStatus);
    if (!updated) {
      const error = new Error("Error al actualizar el ticket");
      (error as any).statusCode = 500;
      throw error;
    }

    return updated;
  }
}
