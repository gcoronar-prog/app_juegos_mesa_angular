import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Bodega } from './bodega';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { Catalogo } from '../../services/catalogo';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('Bodega', () => {
  let component: Bodega;
  let fixture: ComponentFixture<Bodega>;
  let catalogo: Catalogo;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Bodega],
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(Bodega);
    component = fixture.componentInstance;
    catalogo = TestBed.inject(Catalogo);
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

    const nuevo = catalogo.lista().find((p) => p.nombre === 'Catan');
    expect(nuevo).toBeDefined();
    expect(nuevo?.stock).toBe(5);
    expect(component.mensaje).toContain('creado');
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

    const editado = catalogo.buscar(original.id);
    expect(editado?.nombre).toBe('Nombre nuevo');
    expect(editado?.precio).toBe(1234);
  });

  it('Elimina un producto al confirmar', () => {
    spyOn(window, 'confirm').and.returnValue(true); // simula que el admin acepta
    const producto = catalogo.lista()[0];

    component.eliminar(producto);

    expect(catalogo.buscar(producto.id)).toBeUndefined();
  });
});
