// Respuesta genérica de la API
export interface ApiResponse<T> {
  status: string;
  data: T;
}

// Modelos base
export interface Profile {
  id: string;
  name: string;
  description: string | null;
}

export interface User {
  id: string;
  name: string;
  email: string;
  profileId: string;
}

export enum TicketStatus {
  OPEN = 'OPEN',
  IN_PROGRESS = 'IN_PROGRESS',
  RESOLVED = 'RESOLVED',
  REJECTED = 'REJECTED'
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: string;
  userId: string;
  assignedTo: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: string;
  content: string;
  createdAt: string;
  userId: string;
  ticketId: string;
}

// DTOs de Autenticación
export interface LoginRequest {
  email: string;
  password?: string; // Opcional para el modelo de frontend, aunque requerido en la request real
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password?: string;
  profileId: string;
}
