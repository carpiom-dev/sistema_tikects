# backend_09_prompt.md — Servicio y controlador de Tickets


```
Actúa como un ingeniero backend senior.

Genera en orden los siguientes dos archivos:

1. src/services/ticket.service.ts:
   - createTicket(userId, title, description, priority): crea ticket con status OPEN.
   - getAllTickets(filters?: { status? }): retorna lista de tickets.
   - getTicketById(id): retorna ticket o lanza error 404.
   - updateTicketStatus(id, newStatus, requestingUserProfileName): valida que solo el perfil SOPORTE pueda cambiar el status; los únicos estados destino válidos son IN_PROGRESS, RESOLVED, REJECTED. Lanza 403 si el perfil no es SOPORTE y 400 si el status no es válido.

2. src/controllers/ticket.controller.ts:
   - GET / → getAllTickets
   - POST / → createTicket (requiere perfil CLIENTE)
   - GET /:id → getTicketById
   - PATCH /:id/status → updateTicketStatus (requiere perfil SOPORTE)
   - Usa try/catch y next(err) en todos los handlers.

No generes rutas todavía.
```