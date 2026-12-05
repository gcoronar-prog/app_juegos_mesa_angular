import { TestBed } from '@angular/core/testing';
import { Compras } from './compras';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Catalogo } from './catalogo';

describe('Compras', () => {
  let service: Compras;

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
  });

  afterEach(() => sessionStorage.clear());

  it('Una compra descuenta las unidades del inventario', () => {
    const item = { id: 1, nombre: 'Booster Pokémon', precio: 4990, cantidad: 3 };

    expect(service.realizarCompra([item], 14970)).toBeTrue();
    expect(service.stockDisponible(1)).toBe(7); // tenía 10
  });

  it('No permite comprar más unidades que el stock disponible', () => {
    const item = { id: 1, nombre: 'Booster Pokémon', precio: 4990, cantidad: 11 };

    expect(service.realizarCompra([item], 54890)).toBeFalse();
    expect(service.stockDisponible(1)).toBe(10);
  });
});
