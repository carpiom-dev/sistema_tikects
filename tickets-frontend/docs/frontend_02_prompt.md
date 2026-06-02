# frontend_02_prompt.md — Modelos e interfaces TypeScript

```
Actúa como un ingeniero frontend senior.

Genera únicamente el archivo src/app/core/models/index.ts con las interfaces TypeScript que representan el contrato de la API:

- ApiResponse<T>: { status: string; data: T }
- User: { id, name, email, profileId }
- Profile: { id, name, description }
- Ticket: { id, title, description, status: TicketStatus, priority, userId, assignedTo, createdAt, updatedAt }
- TicketStatus: enum con valores OPEN, IN_PROGRESS, RESOLVED, REJECTED
- Comment: { id, content, createdAt, userId, ticketId }
- LoginRequest, LoginResponse (con token), RegisterRequest

No incluyas servicios ni componentes.
```
