import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { LoginComponent } from './login.component';
import { AuthMockService } from '../../../core/services/auth-mock.service';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let mockAuthService: jasmine.SpyObj<AuthMockService>;

  beforeEach(async () => {
    mockAuthService = jasmine.createSpyObj('AuthMockService', ['login']);
    
    // Comportamiento por defecto
    mockAuthService.login.and.returnValue(of({
      token: 'test-token',
      user: { id: '1', name: 'User', email: 'test@test.com', profileId: '1' }
    }));

    await TestBed.configureTestingModule({
      imports: [LoginComponent, ReactiveFormsModule, BrowserAnimationsModule],
      providers: [
        { provide: AuthMockService, useValue: mockAuthService },
        provideRouter([]) // Requerido por routerLink en el HTML
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges(); // Ejecuta ngOnInit y construye el formulario
  });

  it('el formulario es inválido si email o password están vacíos', () => {
    component.loginForm.controls['email'].setValue('');
    component.loginForm.controls['password'].setValue('');
    
    expect(component.loginForm.invalid).toBeTrue();
    expect(component.loginForm.controls['email'].hasError('required')).toBeTrue();
    expect(component.loginForm.controls['password'].hasError('required')).toBeTrue();
  });

  it('el formulario es inválido si el email no tiene formato correcto', () => {
    component.loginForm.controls['email'].setValue('not-an-email');
    component.loginForm.controls['password'].setValue('validPassword123!');
    
    expect(component.loginForm.invalid).toBeTrue();
    expect(component.loginForm.controls['email'].hasError('email')).toBeTrue();
  });

  it('submit con formulario válido llama a AuthService.login() una vez', () => {
    component.loginForm.controls['email'].setValue('test@example.com');
    component.loginForm.controls['password'].setValue('password123');
    
    // Dispara el submit
    component.onSubmit();

    expect(component.loginForm.valid).toBeTrue();
    expect(mockAuthService.login).toHaveBeenCalledTimes(1);
    expect(mockAuthService.login).toHaveBeenCalledWith('test@example.com', 'password123');
  });
});
