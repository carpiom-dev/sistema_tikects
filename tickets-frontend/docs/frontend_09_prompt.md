# frontend_09_prompt.md — Formulario de creación de Ticket (perfil CLIENTE)


```
Actúa como un ingeniero frontend senior.

Genera únicamente el componente src/app/features/tickets/ticket-create/ con:

1. Formulario reactivo con campos: title (required, maxLength 100), description (required, minLength 20), priority (select: LOW | MEDIUM | HIGH | CRITICAL, required).
2. Muestra contadores de caracteres bajo title y description.
3. Al submit llama a TicketService.createTicket() con el userId del usuario logueado (extraído del token).
4. Tras éxito, navega a /tickets y muestra MatSnackBar con mensaje de confirmación.
5. Botón "Cancelar" que navega a /tickets sin guardar.

Solo accesible para el perfil CLIENTE (ya protegido por el RoleGuard definido previamente).
```
