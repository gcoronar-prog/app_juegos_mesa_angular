import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Registro } from './registro';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { Auth } from '../../services/auth';

describe('Registro', () => {
  let component: Registro;
  let fixture: ComponentFixture<Registro>;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Registro],
      providers: [provideRouter(routes)],
    }).compileComponents();

    fixture = TestBed.createComponent(Registro);
    component = fixture.componentInstance;
  });

  it('Registro de usuario con datos validos', () => {
    component.form.setValue({
      nombre: 'José',
      apellido: 'Soto',
      fechaNacimiento: '1990-10-05',
      usuario: 'jsoto',
      correo: 'jose@calabozos.cl',
      password: 'Clave123',
      repetir: 'Clave123',
      direccion: '',
    });
    expect(component.form.valid).toBeTrue();

    fixture.detectChanges();
    const boton: HTMLButtonElement = fixture.nativeElement.querySelector('#registrobtn');
    boton.click();
    fixture.detectChanges();

    const auth = TestBed.inject(Auth);
    const nuevoUsuario = auth.usuarios.find((u) => u.usuario === 'jsoto');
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
