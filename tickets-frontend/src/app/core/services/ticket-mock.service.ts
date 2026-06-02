import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ApiResponse, Ticket, TicketStatus } from '../models';

@Injectable({
  providedIn: 'root'
})
export class TicketMockService {
  private mockTickets: Ticket[] = [
    {
      id: '1',
      title: 'Login page not loading',
      description: 'The login page shows a blank white screen.',
      status: TicketStatus.OPEN,
      priority: 'HIGH',
      userId: 'user-1',
      assignedTo: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '2',
      title: 'Update billing info',
      description: 'Need help updating my credit card on file.',
      status: TicketStatus.IN_PROGRESS,
      priority: 'MEDIUM',
      userId: 'user-2',
      assignedTo: 'admin-1',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '3',
      title: 'Feature request: Dark mode',
      description: 'It would be great to have a dark mode option.',
      status: TicketStatus.RESOLVED,
      priority: 'LOW',
      userId: 'user-1',
      assignedTo: 'admin-2',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
  ];

  getTickets(): Observable<ApiResponse<Ticket[]>> {
    return of({ status: 'success', data: this.mockTickets });
  }

  getTicketById(id: string): Observable<ApiResponse<Ticket>> {
    const ticket = this.mockTickets.find(t => t.id === id) || this.mockTickets[0];
    return of({ status: 'success', data: ticket });
  }

  createTicket(payload: Partial<Ticket>): Observable<ApiResponse<Ticket>> {
    const newTicket: Ticket = {
      id: Math.random().toString(36).substring(7),
      title: payload.title || 'New Ticket',
      description: payload.description || '',
      status: TicketStatus.OPEN,
      priority: payload.priority || 'LOW',
      userId: payload.userId || 'user-1',
      assignedTo: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    return of({ status: 'success', data: newTicket });
  }

  updateTicketStatus(id: string, status: TicketStatus): Observable<ApiResponse<Partial<Ticket>>> {
    return of({ status: 'success', data: { id, status } });
  }
}
