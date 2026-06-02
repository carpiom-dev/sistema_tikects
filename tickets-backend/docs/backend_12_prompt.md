# backend_12_prompt.md — Tests unitarios del servicio de Tickets

```
Actúa como un ingeniero de QA senior con experiencia en Jest.

Genera únicamente el archivo src/tests/ticket.service.test.ts con pruebas unitarias para TicketService usando Jest. Sigue estas reglas:

- Mockea completamente el TicketRepository con jest.fn().
- Escribe casos de prueba para:
  1. createTicket: debe asignar status OPEN por defecto.
  2. updateTicketStatus con perfil SOPORTE y status válido: debe actualizar correctamente.
  3. updateTicketStatus con perfil CLIENTE: debe lanzar error 403.
  4. updateTicketStatus con status inválido: debe lanzar error 400.
  5. getTicketById con ID inexistente: debe lanzar error 404.
- Cada test debe tener un describe y un it descriptivo en español.
- No incluyas tests de controladores ni de integración en este archivo.
```