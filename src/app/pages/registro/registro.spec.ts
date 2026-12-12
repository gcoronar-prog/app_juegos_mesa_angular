import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Registro } from './registro';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { Auth } from '../../services/auth';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('Registro', () => {
  let component: Registro;
  let fixture: ComponentFixture<Registro>;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Registro],
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(Registro);
    component = fixture.componentInstance;
  });

  it('No registra si las contraseñas son diferentes', () => {
    component.form.setValue({
      nombre: 'Ana',
      apellido: 'Rojas',
      fechaNacimiento: '1995-01-01',
      usuario: 'arojas',
      correo: 'ana@calabozos.cl',
      password: 'Clave123',
      repetir: 'Clave999',
      direccion: '',
    });
    component.registrar();

    expect(component.form.hasError('diferentes')).toBeTrue();
    expect(
      TestBed.inject(Auth)
        .usuarios()
        .some((u) => u.usuario === 'arojas'),
    ).toBeFalse();
  });

  it('Rechaza a una persona menor de 13 años', () => {
    const hace10 = new Date();
    hace10.setFullYear(hace10.getFullYear() - 10);
    component.c.fechaNacimiento.setValue(hace10.toISOString().slice(0, 10));

    expect(component.c.fechaNacimiento.hasError('menor13')).toBeTrue();
  });

  it('Registro de usuario con datos validos', () => {
    component.form.setValue({
      nombre: 'José',
      apellido: 'Soto',
      fechaNacimiento: '1990-10-05',
      usuario: 'jsoto',
      correo: 'jose@calabozos.cl',
      password: 'Clave123!',
      repetir: 'Clave123!',
      direccion: '',
    });
    expect(component.form.valid).toBeTrue();

    fixture.detectChanges();
    const boton: HTMLButtonElement = fixture.nativeElement.querySelector('#registrobtn');
    boton.click();
    fixture.detectChanges();

    const auth = TestBed.inject(Auth);
    const nuevoUsuario = auth.usuarios().find((u) => u.usuario === 'jsoto');
    expect(nuevoUsuario).toBeDefined();
    expect(nuevoUsuario?.correo).toBe('jose@calabozos.cl');
    expect(nuevoUsuario?.rol).toBe('cliente');

    expect(fixture.nativeElement.querySelector('#alertaFormu').textContent).toContain(
      'El usuario jsoto ha sido registrado',
    );
    expect(component.form.controls.nombre.value).toBe('');
  });

  it('rechazar campo nombre escrito con números', () => {
    component.form.controls.nombre.setValue('123456');

    expect(component.form.controls.nombre.hasError('pattern')).toBeTrue();
  });
  it('Aceptar campo nombre escrito correctamente', () => {
    component.form.controls.nombre.setValue('Juan');

    expect(component.form.controls.nombre.valid).toBeTrue();
  });

  it('mostrar error por campo requerido', () => {
    component.form.controls.nombre.setValue('');

    expect(component.form.controls.nombre.hasError('required')).toBeTrue();
  });
});
