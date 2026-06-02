import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { TicketMockService } from '../../../core/services/ticket-mock.service';
import { Ticket, TicketStatus } from '../../../core/models';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-ticket-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatChipsModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule
  ],
  templateUrl: './ticket-detail.component.html',
  styleUrls: ['./ticket-detail.component.scss']
})
export class TicketDetailComponent implements OnInit {
  ticket: Ticket | null = null;
  isLoading = true;
  isSoporte = false;
  isUpdating = false;

  // Hacemos que la enum esté disponible en la plantilla
  readonly TicketStatus = TicketStatus;

  private route = inject(ActivatedRoute);
  private ticketService = inject(TicketMockService);
  private snackBar = inject(MatSnackBar);

  ngOnInit(): void {
    this.checkUserRole();
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadTicket(id);
    } else {
      this.isLoading = false;
      this.snackBar.open('ID de ticket inválido', 'Cerrar', { duration: 3000 });
    }
  }

  loadTicket(id: string): void {
    this.isLoading = true;
    this.ticketService.getTicketById(id).subscribe({
      next: (res) => {
        this.ticket = res.data;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
        this.snackBar.open('Error al cargar el detalle del ticket', 'Cerrar', { duration: 3000 });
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
          
          // Verifica perfil SOPORTE
          this.isSoporte = payload.profileId === 'a0000000-0000-0000-0000-000000000002' || payload.profileName === 'SOPORTE';
        }
      }
    } catch (e) {
      console.error('Error verificando rol', e);
    }
  }

  updateStatus(newStatus: TicketStatus): void {
    if (!this.ticket) return;

    this.isUpdating = true;
    this.ticketService.updateTicketStatus(this.ticket.id, newStatus).subscribe({
      next: (res) => {
        if (this.ticket && res.data.status) {
          this.ticket.status = res.data.status;
          this.snackBar.open('Estado actualizado', 'Cerrar', { duration: 2000 });
        }
        this.isUpdating = false;
      },
      error: () => {
        this.snackBar.open('Error al actualizar estado', 'Cerrar', { duration: 3000 });
        this.isUpdating = false;
      }
    });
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
}
