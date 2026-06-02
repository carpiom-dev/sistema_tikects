import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TicketMockService } from '../../../core/services/ticket-mock.service';
import { Ticket, TicketStatus } from '../../../core/models';

import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatBadgeModule } from '@angular/material/badge';

@Component({
  selector: 'app-ticket-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatChipsModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatBadgeModule
  ],
  templateUrl: './ticket-list.component.html',
  styleUrls: ['./ticket-list.component.scss']
})
export class TicketListComponent implements OnInit {
  tickets: Ticket[] = [];
  isLoading = true;
  isClienteUser = false;

  private ticketService = inject(TicketMockService);
  private snackBar = inject(MatSnackBar);

  ngOnInit(): void {
    this.checkUserRole();
    this.loadTickets();
  }

  loadTickets(): void {
    this.isLoading = true;
    this.ticketService.getTickets().subscribe({
      next: (res) => {
        this.tickets = res.data;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
        this.snackBar.open('Error al cargar los tickets', 'Cerrar', { duration: 3000 });
      }
    });
  }

  checkUserRole(): void {
    try {
      const token = localStorage.getItem('auth_token');
      if (token) {
        const payloadBase64 = token.split('.')[1];
        if (payloadBase64) {
          const base64 = payloadBase64.replace(/-/g, '+').replace(/_/g, '/');
          const payloadJson = decodeURIComponent(
            window.atob(base64)
              .split('')
              .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
              .join('')
          );
          const payload = JSON.parse(payloadJson);
          
          // ID predeterminado que usamos para CLIENTE en el auth-mock
          this.isClienteUser = payload.profileId === 'a0000000-0000-0000-0000-000000000003' || payload.profileName === 'CLIENTE';
        }
      }
    } catch (e) {
      console.error('Error verificando rol de usuario', e);
    }
  }

  getStatusClass(status: TicketStatus): string {
    switch (status) {
      case TicketStatus.OPEN: return 'status-open';
      case TicketStatus.IN_PROGRESS: return 'status-in-progress';
      case TicketStatus.RESOLVED: return 'status-resolved';
      case TicketStatus.REJECTED: return 'status-rejected';
      default: return '';
    }
  }

  getStatusLabel(status: TicketStatus): string {
    switch (status) {
      case TicketStatus.OPEN: return 'ABIERTO';
      case TicketStatus.IN_PROGRESS: return 'EN PROGRESO';
      case TicketStatus.RESOLVED: return 'RESUELTO';
      case TicketStatus.REJECTED: return 'RECHAZADO';
      default: return status;
    }
  }

  truncateString(str: string, num: number): string {
    if (str.length <= num) {
      return str;
    }
    return str.slice(0, num) + '...';
  }
}
