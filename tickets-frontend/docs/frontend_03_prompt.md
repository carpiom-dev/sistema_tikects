# frontend_03_prompt.md — Mock services

```
Actúa como un ingeniero frontend senior.

Genera únicamente los servicios Angular en src/app/core/services/ que retornen datos mockeados (sin llamadas HTTP reales) siguiendo exactamente el contrato JSON de la API documentado:

1. ticket-mock.service.ts:
   - getTickets(): Observable<ApiResponse<Ticket[]>> retorna un array con al menos 3 tickets de prueba con diferentes estados y prioridades.
   - getTicketById(id): Observable<ApiResponse<Ticket>>
   - createTicket(payload): Observable<ApiResponse<Ticket>>
   - updateTicketStatus(id, status): Observable<ApiResponse<Partial<Ticket>>>

2. auth-mock.service.ts:
   - login(email, password): Observable<LoginResponse> retorna un JWT simulado hardcodeado.
   - register(payload): Observable<ApiResponse<User>>

Usa of() de RxJS para simular las respuestas. No uses HttpClient todavía.
```
