import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Recuperar } from './recuperar';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { Auth } from '../../services/auth';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('Recuperar', () => {
  let component: Recuperar;
  let fixture: ComponentFixture<Recuperar>;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Recuperar],
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    TestBed.inject(Auth).usuarios.set([
      {
        id: 2,
        usuario: 'cliente',
        correo: 'cliente@calabozos.cl',
        password: 'Cliente123!',
        rol: 'cliente',
      },
    ]);
    fixture = TestBed.createComponent(Recuperar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('Validar formato mail', () => {
    component.form.controls.correo.setValue('jojo soy un correo (mentira)');
    expect(component.form.controls.correo.hasError('email')).toBeTrue();
  });

  it('Validar que correo existe en el sistema', () => {
    component.form.controls.correo.setValue('cliente@calabozos.cl');
    expect(component.form.controls.correo.valid).toBeTrue();

    component.recuperarPass();

    expect(component.existe).toBeTrue();
    expect(component.mensaje).toContain('cliente@calabozos.cl');
  });
});
