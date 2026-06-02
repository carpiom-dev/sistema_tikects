# Tickets Frontend

Una aplicación de gestión de tickets de soporte técnico construida con Angular 17+ y Material Design. Permite a los clientes crear y dar seguimiento a sus incidencias, y al equipo de soporte gestionarlas eficientemente.

## Requisitos Previos

- **Node.js**: v18.13.0 o superior (recomendado v20+).
- **Angular CLI**: v17+ (se puede usar vía `npx` sin instalación global).

## Instalación y Ejecución

1. **Clonar el repositorio**:
   ```bash
   git clone <url-del-repositorio>
   cd tickets-frontend
   ```

2. **Instalar dependencias**:
   ```bash
   npm install
   ```

3. **Ejecutar servidor de desarrollo**:
   ```bash
   npm start
   # O alternativamente: ng serve
   ```
   La aplicación estará disponible en `http://localhost:4200/`.

## Cambiar entre Mock y API Real

Por defecto durante el desarrollo inicial, la aplicación puede estar utilizando servicios simulados (`AuthMockService`, `TicketMockService`). Para conectar al backend real:

1. Modifica o crea el archivo `src/environments/environment.ts` (o `environment.development.ts`).
2. Agrega una bandera `useMock: false` y define la URL de tu API, por ejemplo: `apiUrl: 'http://localhost:3000/api'`.
3. Actualiza el `app.config.ts` o los componentes/servicios para inyectar la implementación HTTP real (`TicketService` con `HttpClient`) en lugar de los mocks, condicionado por las variables de entorno.

## Construcción para Producción

Para compilar y minificar la aplicación lista para un servidor de producción:

```bash
ng build --configuration production
```
Los archivos estáticos se generarán dentro del directorio `dist/`.

## Tests y Cobertura (Coverage)

El proyecto incluye configuración para pruebas unitarias exigiendo un 80% de cobertura mínima en branches, statements, lines y functions. Para correr las pruebas y generar el reporte:

```bash
npm run test:coverage
```
*(Los reportes se generarán en la consola como `text-summary` y en la carpeta `coverage/` como `lcov`)*.

## Perfiles de Usuario y Vistas

La aplicación está diseñada bajo un sistema de control de acceso basado en roles (Role-Based Access Control) con guards funcionales.

### Perfiles:
- **CLIENTE**: Puede ver el listado de tickets, acceder al formulario para abrir un "Nuevo Ticket", y ver el detalle de los mismos.
- **SOPORTE**: Puede ver todos los tickets y acceder al detalle. En el detalle posee un panel de acciones exclusivas para cambiar el ciclo de vida del ticket ("Atendiendo", "Rechazar", "Resolver").
- **ADMIN**: Tiene acceso a un módulo de administración (sidebar completo) para gestionar Entidades, Perfiles y Opciones del sistema a través de tablas de datos (`MatTable`).

### Vistas Principales:
- **/login** & **/register**: Formularios de acceso y creación de usuarios con validaciones reactivas cruzadas.
- **/tickets**: Cuadrícula (grid) responsiva de tarjetas (`MatCard`) que resume las incidencias con colores semánticos (`MatChips`).
- **/tickets/:id**: Detalle completo con información histórica, meta-datos y panel interactivo para el equipo de soporte.
- **/admin/profiles**, **/admin/modules**, **/admin/options**: Paneles administrativos con vistas en formato tabla (`CRUD` UI).
