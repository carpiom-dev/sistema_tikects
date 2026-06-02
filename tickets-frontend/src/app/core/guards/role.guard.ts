import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const roleGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const allowedRoles = route.data['roles'] as string[];
  const token = localStorage.getItem('auth_token');

  if (!token) {
    return router.createUrlTree(['/login']);
  }

  if (!allowedRoles || allowedRoles.length === 0) {
    return true;
  }

  try {
    // Extraer payload del JWT (header.payload.signature)
    const payloadBase64 = token.split('.')[1];
    
    if (payloadBase64) {
      // Manejar padding de base64url si es necesario y decodificar
      const base64 = payloadBase64.replace(/-/g, '+').replace(/_/g, '/');
      const payloadJson = decodeURIComponent(
        window.atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      
      const payload = JSON.parse(payloadJson);
      // El prompt dice "extraer el profileName" (o ID si estás usando IDs).
      const userRole = payload.profileName || payload.profileId;

      if (allowedRoles.includes(userRole)) {
        return true;
      }
    }
  } catch (error) {
    console.error('Error decodificando el token JWT:', error);
  }

  return router.createUrlTree(['/unauthorized']);
};
