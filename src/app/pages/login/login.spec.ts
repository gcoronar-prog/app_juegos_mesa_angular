import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Login } from './login';
import { provideRouter, Router } from '@angular/router';
import { routes } from '../../app.routes';
import { Auth } from '../../services/auth';

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;

  beforeEach(async () => {
    localStorage.clear();
    sessionStorage.clear();

    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [provideRouter(routes)],
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('Ingreso de usuario valido', () => {
    const router = TestBed.inject(Router);
    spyOn(router, 'navigate');

    component.c.correo.setValue('cliente@calabozos.cl');
    component.c.password.setValue('Cliente123!');
    component.ingresar();

    const auth = TestBed.inject(Auth);
    expect(auth.sesion()?.usuario).toBe('cliente');
    expect(auth.sesion()?.rol).toBe('cliente');
    expect(router.navigate).toHaveBeenCalledWith(['/']);
    expect(component.error).toBe('');
  });
});
