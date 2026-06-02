# frontend_13_prompt.md — Tests unitarios de TicketListComponent

```
Actúa como un ingeniero de QA senior especialista en Angular Testing.

Genera únicamente el archivo src/app/features/tickets/ticket-list/ticket-list.component.spec.ts con pruebas unitarias usando Jasmine/Karma:

1. Configura TestBed con un mock de TicketService que retorna un array de 2 tickets simulados.
2. Casos de prueba:
   - El componente crea el componente correctamente (should create).
   - ngOnInit llama a getTickets() exactamente una vez.
   - Los tickets se renderizan en el DOM (verifica que haya 2 MatCard).
   - El botón FAB "Nuevo Ticket" es visible solo cuando el usuario tiene perfil CLIENTE.
   - Cuando el servicio retorna error, se muestra el mensaje de error.
3. Usa fakeAsync/tick para los Observables.
4. No incluyas tests de otros componentes en este archivo.
```
