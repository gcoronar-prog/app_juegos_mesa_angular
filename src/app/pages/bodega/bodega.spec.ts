import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Bodega } from './bodega';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { Catalogo } from '../../services/catalogo';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';

describe('Bodega', () => {
  let component: Bodega;
  let fixture: ComponentFixture<Bodega>;
  let catalogo: Catalogo;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Bodega],
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(Bodega);
    component = fixture.componentInstance;
    catalogo = TestBed.inject(Catalogo);
    http = TestBed.inject(HttpTestingController);
    catalogo.lista.set([
      {
        id: 1,
        nombre: 'Booster Pokémon',
        categoria: 'tcg',
        precio: 4990,
        imagen: 'img/booster-pokemon-tcg.png',
        descripcion: 'Sobre de 10 cartas.',
        stock: 10,
      },
    ]);
    await fixture.whenStable();
  });

  it('Crea un producto nuevo con datos válidos', () => {
    component.form.setValue({
      id: 0,
      nombre: 'Catan',
      categoria: 'wargames',
      precio: 39990,
      stock: 5,
      imagen: 'img/catan.jpg',
      descripcion: 'Juego de estrategia para 3 a 4 jugadores.',
    });
    component.guardarProducto();

    const req = http.expectOne({ method: 'POST', url: 'http://localhost:3000/productos' });
    req.flush(req.request.body);
    expect(component.mensaje()).toContain('creado');
  });

  it('No guarda un producto con precio inválido', () => {
    const antes = catalogo.lista().length;
    component.form.setValue({
      id: 0,
      nombre: 'Catan',
      categoria: 'wargames',
      precio: -10,
      stock: 5,
      imagen: 'img/catan.jpg',
      descripcion: 'Juego de estrategia para 3 a 4 jugadores.',
    });
    component.guardarProducto();

    expect(component.c.precio.hasError('min')).toBeTrue();
    expect(catalogo.lista().length).toBe(antes);
  });

  it('Modifica el nombre y precio de un producto existente', () => {
    const original = catalogo.lista()[0];
    component.editar(original);
    component.c.nombre.setValue('Nombre nuevo');
    component.c.precio.setValue(1234);
    component.guardarProducto();

    const req = http.expectOne({ method: 'PUT', url: 'http://localhost:3000/productos/1' });
    req.flush(req.request.body);

    const editado = catalogo.buscar(original.id);
    expect(editado?.nombre).toBe('Nombre nuevo');
    expect(editado?.precio).toBe(1234);
  });

  it('Elimina un producto al confirmar', () => {
    spyOn(window, 'confirm').and.returnValue(true); // simula que el admin acepta
    const producto = catalogo.lista()[0];

    component.eliminar(producto);
    http.expectOne({ method: 'DELETE', url: 'http://localhost:3000/productos/1' }).flush(null);
    expect(catalogo.buscar(producto.id)).toBeUndefined();
  });

  it('No confirma el producto si el servidor falla', () => {
    spyOn(window, 'alert');
    component.form.setValue({
      id: 0,
      nombre: 'Catan',
      categoria: 'wargames',
      precio: 39990,
      stock: 5,
      imagen: 'img/catan.jpg',
      descripcion: 'Juego de estrategia para 3 a 4 jugadores.',
    });
    component.guardarProducto();
    http
      .expectOne({ method: 'POST', url: 'http://localhost:3000/productos' })
      .flush(null, { status: 500, statusText: 'Error' });
    expect(catalogo.lista().some((p) => p.nombre === 'Catan')).toBeFalse();
    expect(component.mensaje()).toBe('');
    expect(window.alert).toHaveBeenCalled();
  });
});
