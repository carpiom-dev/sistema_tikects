import { Repository } from "typeorm";
import { AppDataSource } from "../config/database";
import { Ticket, TicketStatus } from "../models/Ticket";

export class TicketRepository {
  private repository: Repository<Ticket>;

  constructor() {
    this.repository = AppDataSource.getRepository(Ticket);
  }

  async findAll(status?: TicketStatus): Promise<Ticket[]> {
    const query = this.repository
      .createQueryBuilder("ticket")
      .leftJoinAndSelect("ticket.user", "user")
      .leftJoinAndSelect("ticket.assignedTo", "assignedTo")
      .orderBy("ticket.createdAt", "DESC");

    if (status) {
      query.where("ticket.status = :status", { status });
    }

    return query.getMany();
  }

  async findById(id: string): Promise<Ticket | null> {
    return this.repository.findOne({
      where: { id },
      relations: {
        user: true,
        assignedTo: true,
        comments: { user: true },
      },
    });
  }

  async create(data: Partial<Ticket>): Promise<Ticket> {
    const ticket = this.repository.create(data);
    return this.repository.save(ticket);
  }

  async updateStatus(id: string, status: TicketStatus): Promise<Ticket | null> {
    await this.repository.update(id, { status });
    return this.findById(id);
  }
}
