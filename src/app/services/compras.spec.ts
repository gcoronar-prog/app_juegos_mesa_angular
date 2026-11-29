import { TestBed } from '@angular/core/testing';
import { Compras } from './compras';

describe('Compras', () => {
  let service: Compras;

  beforeEach(() => {
    localStorage.clear();
    sessionStorage.setItem('sesion', JSON.stringify({ usuario: 'cliente', rol: 'cliente' }));
    TestBed.configureTestingModule({});
    service = TestBed.inject(Compras);
  });

  afterEach(() => sessionStorage.clear());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('Una compra descuenta las unidades del inventario', () => {
    const item = { id: 'booster-pokemon', nombre: 'Booster Pokémon', precio: 4990, cantidad: 3 };

    expect(service.realizarCompra([item], 14970)).toBeTrue();
    expect(service.stockDisponible('booster-pokemon')).toBe(7); // tenía 10
  });

  it('No permite comprar más unidades que el stock disponible', () => {
    const item = { id: 'booster-pokemon', nombre: 'Booster Pokémon', precio: 4990, cantidad: 11 };

    expect(service.realizarCompra([item], 54890)).toBeFalse();
    expect(service.stockDisponible('booster-pokemon')).toBe(10);
  });
});
