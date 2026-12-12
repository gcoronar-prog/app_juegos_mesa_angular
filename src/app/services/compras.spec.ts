import { TestBed } from '@angular/core/testing';
import { Compras } from './compras';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Catalogo } from './catalogo';

describe('Compras', () => {
  let service: Compras;
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    sessionStorage.setItem('sesion', JSON.stringify({ usuario: 'cliente', rol: 'cliente' }));
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(Compras);
    TestBed.inject(Catalogo).lista.set([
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
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => sessionStorage.clear());

  it('Una compra descuenta las unidades del inventario', () => {
    const item = { id: 1, nombre: 'Booster Pokémon', precio: 4990, cantidad: 3 };

    let resultado = false;

    service.realizarCompra([item], 14970).subscribe((ok) => (resultado = ok));
    const req = http.expectOne({ method: 'PUT', url: 'http://localhost:3000/productos/1' });
    req.flush(req.request.body);
    expect(resultado).toBeTrue();
    expect(service.stockDisponible(1)).toBe(7); // tenía 10
  });

  it('No permite comprar más unidades que el stock disponible', () => {
    const item = { id: 1, nombre: 'Booster Pokémon', precio: 4990, cantidad: 11 };

    let resultado = true;

    service.realizarCompra([item], 54890).subscribe((ok) => (resultado = ok));

    expect(resultado).toBeFalse();
    expect(service.stockDisponible(1)).toBe(10);
  });

  it('Si el servidor falla no descuenta stock', () => {
    const item = { id: 1, nombre: 'Booster Pokémon', precio: 4990, cantidad: 3 };

    service.realizarCompra([item], 14970).subscribe({ error: () => {} });
    http
      .expectOne({ method: 'PUT', url: 'http://localhost:3000/productos/1' })
      .flush(null, { status: 500, statusText: 'Error' });

    expect(service.stockDisponible(1)).toBe(10);
    expect(service.getHistorial().length).toBe(0);
  });
});
