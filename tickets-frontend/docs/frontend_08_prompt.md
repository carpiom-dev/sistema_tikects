# frontend_08_prompt.md — Listado de Tickets

```
Actúa como un ingeniero frontend senior especialista en UI.

Genera únicamente el componente src/app/features/tickets/ticket-list/ con:

1. Llama a TicketService.getTickets() en ngOnInit y almacena el resultado.
2. Renderiza los tickets en tarjetas (MatCard) mostrando: título, descripción truncada a 100 chars, estado (con chip de color: OPEN=azul, IN_PROGRESS=amarillo, RESOLVED=verde, REJECTED=rojo) y prioridad (badge).
3. Incluye un botón flotante (FAB) "Nuevo Ticket" visible solo para el perfil CLIENTE.
4. Maneja el estado de carga con MatProgressSpinner y el estado de error con un MatSnackBar.
5. La lista debe ser responsive (grid de 1 col en mobile, 2 en tablet, 3 en desktop usando CSS Grid).

No incluyas el detalle ni el formulario de creación todavía.
```
