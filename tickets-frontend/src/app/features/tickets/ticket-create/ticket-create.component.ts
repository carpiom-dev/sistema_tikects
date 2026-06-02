import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { TicketMockService } from '../../../core/services/ticket-mock.service';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-ticket-create',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatSnackBarModule
  ],
  templateUrl: './ticket-create.component.html',
  styleUrls: ['./ticket-create.component.scss']
})
export class TicketCreateComponent {
  ticketForm: FormGroup;
  isLoading = false;

  priorities = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];

  private fb = inject(FormBuilder);
  private ticketService = inject(TicketMockService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  constructor() {
    this.ticketForm = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(100)]],
      description: ['', [Validators.required, Validators.minLength(20)]],
      priority: ['', Validators.required]
    });
  }

  get userId(): string {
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
          return payload.userId || payload.id || 'user-1';
        }
      }
    } catch (e) {
      console.error('Error decodificando JWT para userId', e);
    }
    return 'user-1'; // fallback
  }

  onSubmit(): void {
    if (this.ticketForm.invalid) {
      this.ticketForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    
    const payload = {
      ...this.ticketForm.value,
      userId: this.userId
    };

    this.ticketService.createTicket(payload).subscribe({
      next: () => {
        this.isLoading = false;
        this.snackBar.open('Ticket creado exitosamente', 'Cerrar', { duration: 3000 });
        this.router.navigate(['/tickets']);
      },
      error: () => {
        this.isLoading = false;
        this.snackBar.open('Error al crear el ticket', 'Cerrar', { duration: 3000 });
      }
    });
  }
}
