import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { TicketListComponent } from './ticket-list.component';
import { TicketMockService } from '../../../core/services/ticket-mock.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { of, throwError } from 'rxjs';
import { TicketStatus } from '../../../core/models';
import { provideRouter } from '@angular/router';
import { By } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

describe('TicketListComponent', () => {
  let component: TicketListComponent;
  let fixture: ComponentFixture<TicketListComponent>;
  let mockTicketService: jasmine.SpyObj<TicketMockService>;
  let mockSnackBar: jasmine.SpyObj<MatSnackBar>;

  const mockTickets = [
    {
      id: '1', title: 'Ticket 1', description: 'Desc 1', status: TicketStatus.OPEN,
      priority: 'HIGH', userId: 'u1', assignedTo: null, createdAt: '', updatedAt: ''
    },
    {
      id: '2', title: 'Ticket 2', description: 'Desc 2', status: TicketStatus.RESOLVED,
      priority: 'LOW', userId: 'u2', assignedTo: 's1', createdAt: '', updatedAt: ''
    }
  ];

  beforeEach(async () => {
    mockTicketService = jasmine.createSpyObj('TicketMockService', ['getTickets']);
    mockSnackBar = jasmine.createSpyObj('MatSnackBar', ['open']);

    // Comportamiento por defecto del mock
    mockTicketService.getTickets.and.returnValue(of({ status: 'success', data: mockTickets }));

    await TestBed.configureTestingModule({
      imports: [TicketListComponent, BrowserAnimationsModule],
      providers: [
        { provide: TicketMockService, useValue: mockTicketService },
        { provide: MatSnackBar, useValue: mockSnackBar },
        provideRouter([]) // Necesario porque el componente usa routerLink
      ]
    }).compileComponents();

    // Limpiamos el localStorage antes de cada prueba para aislar el estado
    localStorage.removeItem('auth_token');

    fixture = TestBed.createComponent(TicketListComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    localStorage.removeItem('auth_token');
  });

  it('debe crear el componente correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('debe llamar a getTickets() exactamente una vez en ngOnInit', fakeAsync(() => {
    fixture.detectChanges(); // Dispara ngOnInit
    tick(); // Resuelve el Observable

    expect(mockTicketService.getTickets).toHaveBeenCalledTimes(1);
    expect(component.tickets.length).toBe(2);
  }));

  it('debe renderizar los tickets en el DOM como tarjetas MatCard', fakeAsync(() => {
    fixture.detectChanges();
    tick();
    fixture.detectChanges(); // Actualiza el DOM tras resolver los datos

    const cards = fixture.debugElement.queryAll(By.css('mat-card.ticket-card'));
    expect(cards.length).toBe(2);
  }));

  it('debe mostrar el botón FAB "Nuevo Ticket" SOLO cuando el usuario tiene perfil CLIENTE', fakeAsync(() => {
    // Simulamos un JWT con el profileName "CLIENTE"
    const payload = btoa(JSON.stringify({ profileName: 'CLIENTE' }));
    localStorage.setItem('auth_token', `header.${payload}.signature`);

    fixture.detectChanges();
    tick();
    fixture.detectChanges();

    const fabBtn = fixture.debugElement.query(By.css('.fab-btn'));
    expect(fabBtn).toBeTruthy('El botón FAB debería existir en el DOM para el perfil CLIENTE');
  }));

  it('NO debe mostrar el botón FAB cuando el usuario NO es CLIENTE (ej. SOPORTE)', fakeAsync(() => {
    const payload = btoa(JSON.stringify({ profileName: 'SOPORTE' }));
    localStorage.setItem('auth_token', `header.${payload}.signature`);

    fixture.detectChanges();
    tick();
    fixture.detectChanges();

    const fabBtn = fixture.debugElement.query(By.css('.fab-btn'));
    expect(fabBtn).toBeFalsy('El botón FAB no debe mostrarse para SOPORTE');
  }));

  it('debe mostrar un mensaje de error con MatSnackBar si el servicio retorna error', fakeAsync(() => {
    // Forzamos un error en la llamada
    mockTicketService.getTickets.and.returnValue(throwError(() => new Error('Error de API')));
    
    fixture.detectChanges();
    tick();

    expect(mockSnackBar.open).toHaveBeenCalledWith('Error al cargar los tickets', 'Cerrar', { duration: 3000 });
    expect(component.isLoading).toBeFalse();
  }));
});
