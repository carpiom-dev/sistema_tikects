import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ApiResponse, LoginResponse, RegisterRequest, User } from '../models';

@Injectable({
  providedIn: 'root'
})
export class AuthMockService {
  login(email: string, password?: string): Observable<LoginResponse> {
    return of({
      token: 'mock-jwt-token-1234567890',
      user: {
        id: 'user-1',
        name: 'Mock User',
        email: email,
        profileId: 'a0000000-0000-0000-0000-000000000003' // CLIENTE por defecto
      }
    });
  }

  register(payload: RegisterRequest): Observable<ApiResponse<User>> {
    const newUser: User = {
      id: Math.random().toString(36).substring(7),
      name: payload.name,
      email: payload.email,
      profileId: payload.profileId
    };
    return of({ status: 'success', data: newUser });
  }
}
