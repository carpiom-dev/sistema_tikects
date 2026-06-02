import { TicketService } from "../services/ticket.service";
import { TicketRepository } from "../repositories/ticket.repository";
import { TicketStatus } from "../models/Ticket";

// Mock completo del TicketRepository
const mockRepository = {
  findAll: jest.fn(),
  findById: jest.fn(),
  create: jest.fn(),
  updateStatus: jest.fn(),
} as unknown as jest.Mocked<TicketRepository>;

describe("TicketService", () => {
  let service: TicketService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new TicketService(mockRepository);
  });

  // ─────────────────────────────────────────────────────
  // createTicket
  // ─────────────────────────────────────────────────────
  describe("createTicket", () => {
    it("debe crear un ticket con status OPEN por defecto", async () => {
      const ticketData = {
        userId: "user-1",
        title: "Error en la plataforma",
        description: "No puedo acceder al módulo de reportes",
        priority: "HIGH",
        status: TicketStatus.OPEN,
      };

      mockRepository.create.mockResolvedValue({
        id: "ticket-1",
        ...ticketData,
        createdAt: new Date(),
        updatedAt: new Date(),
      } as any);

      const result = await service.createTicket(
        ticketData.userId,
        ticketData.title,
        ticketData.description,
        ticketData.priority
      );

      expect(mockRepository.create).toHaveBeenCalledWith({
        userId: ticketData.userId,
        title: ticketData.title,
        description: ticketData.description,
        priority: ticketData.priority,
        status: TicketStatus.OPEN,
      });
      expect(result.status).toBe(TicketStatus.OPEN);
    });
  });

  // ─────────────────────────────────────────────────────
  // updateTicketStatus
  // ─────────────────────────────────────────────────────
  describe("updateTicketStatus", () => {
    const existingTicket = {
      id: "ticket-1",
      title: "Ticket de prueba",
      description: "Descripción",
      status: TicketStatus.OPEN,
      priority: "HIGH",
      userId: "user-1",
      assignedToId: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    it("debe actualizar el status correctamente cuando el perfil es SOPORTE y el status es válido", async () => {
      mockRepository.findById.mockResolvedValue(existingTicket as any);
      mockRepository.updateStatus.mockResolvedValue({
        ...existingTicket,
        status: TicketStatus.IN_PROGRESS,
      } as any);

      const result = await service.updateTicketStatus(
        "ticket-1",
        TicketStatus.IN_PROGRESS,
        "SOPORTE"
      );

      expect(mockRepository.updateStatus).toHaveBeenCalledWith(
        "ticket-1",
        TicketStatus.IN_PROGRESS
      );
      expect(result.status).toBe(TicketStatus.IN_PROGRESS);
    });

    it("debe lanzar error 403 cuando el perfil es CLIENTE", async () => {
      try {
        await service.updateTicketStatus(
          "ticket-1",
          TicketStatus.RESOLVED,
          "CLIENTE"
        );
        // Si no lanza, forzar fallo
        throw new Error("Debería haber lanzado un error");
      } catch (error: any) {
        expect(error.statusCode).toBe(403);
        expect(error.message).toContain("SOPORTE");
      }

      // No debe haber llamado al repositorio
      expect(mockRepository.updateStatus).not.toHaveBeenCalled();
    });

    it("debe lanzar error 400 cuando el status destino no es válido", async () => {
      try {
        await service.updateTicketStatus(
          "ticket-1",
          TicketStatus.OPEN,
          "SOPORTE"
        );
        throw new Error("Debería haber lanzado un error");
      } catch (error: any) {
        expect(error.statusCode).toBe(400);
        expect(error.message).toContain("Estado no válido");
      }

      expect(mockRepository.updateStatus).not.toHaveBeenCalled();
    });
  });

  // ─────────────────────────────────────────────────────
  // getTicketById
  // ─────────────────────────────────────────────────────
  describe("getTicketById", () => {
    it("debe lanzar error 404 cuando el ticket no existe", async () => {
      mockRepository.findById.mockResolvedValue(null);

      try {
        await service.getTicketById("id-inexistente");
        throw new Error("Debería haber lanzado un error");
      } catch (error: any) {
        expect(error.statusCode).toBe(404);
        expect(error.message).toContain("no encontrado");
      }
    });

    it("debe retornar el ticket cuando existe", async () => {
      const ticket = {
        id: "ticket-1",
        title: "Ticket existente",
        description: "Descripción",
        status: TicketStatus.OPEN,
        priority: "MEDIUM",
        userId: "user-1",
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockRepository.findById.mockResolvedValue(ticket as any);

      const result = await service.getTicketById("ticket-1");

      expect(result).toEqual(ticket);
      expect(mockRepository.findById).toHaveBeenCalledWith("ticket-1");
    });
  });
});
