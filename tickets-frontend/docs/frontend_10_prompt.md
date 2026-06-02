# frontend_10_prompt.md — Vista de detalle de Ticket (perfil SOPORTE)


```
Actúa como un ingeniero frontend senior.

Genera únicamente el componente src/app/features/tickets/ticket-detail/ con:

1. Carga el ticket por ID desde la URL (ActivatedRoute) al inicializar.
2. Muestra todos los campos del ticket con el mismo chip de estado de la lista.
3. Si el usuario tiene perfil SOPORTE, renderiza un panel de acciones con tres botones:
   - "Atendiendo" → llama updateTicketStatus(id, 'IN_PROGRESS'), deshabilitado si el ticket ya está en ese estado.
   - "Rechazar" → llama updateTicketStatus(id, 'REJECTED').
   - "Resolver" → llama updateTicketStatus(id, 'RESOLVED').
4. Tras cada cambio de estado, actualiza el chip en la vista sin recargar la página.
5. Incluye botón "Volver al listado".
```
