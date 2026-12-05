import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Auth, Usuario } from './auth';

describe('Auth', () => {
  let service: Auth;
  let http: HttpTestingController;
  const URL = 'http://localhost:3000/usuarios';
  const cliente: Usuario = {
    id: 2,
    usuario: 'cliente',
    correo: 'cliente@calabozos.cl',
    password: 'Cliente123!',
    rol: 'cliente',
  };

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(Auth);
    http = TestBed.inject(HttpTestingController);
    http.expectOne(URL).flush([cliente]); // json-server simulado responde con un usuario
  });

  afterEach(() => http.verify());

  it('Inicia sesión con un usuario de json-server', () => {
    expect(service.login('cliente@calabozos.cl', 'Cliente123!')).toBeTrue();
    expect(service.sesion()?.rol).toBe('cliente');
  });

  it('Registrar envía POST con el id siguiente', () => {
    service.registrar({
      usuario: 'ana',
      correo: 'ana@calabozos.cl',
      password: 'Clave123',
      rol: 'cliente',
    });
    const peticion = http.expectOne(URL);
    expect(peticion.request.method).toBe('POST');
    expect(peticion.request.body.id).toBe(3);
  });

  it('Eliminar envía DELETE y lo quita de la lista', () => {
    service.eliminarUsuario(2);
    expect(http.expectOne(`${URL}/2`).request.method).toBe('DELETE');
    expect(service.usuarios().length).toBe(0);
  });
});
