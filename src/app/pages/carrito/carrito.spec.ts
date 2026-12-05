import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Carrito } from './carrito';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('Carrito', () => {
  let component: Carrito;
  let fixture: ComponentFixture<Carrito>;

  beforeEach(async () => {
    localStorage.clear();
    sessionStorage.setItem('sesion', JSON.stringify({ usuario: 'cliente', rol: 'cliente' }));
    localStorage.setItem(
      'carrito_cliente',
      JSON.stringify([{ id: 1, nombre: 'Booster Pokémon', precio: 4990, cantidad: 1 }]),
    );

    await TestBed.configureTestingModule({
      imports: [Carrito],
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(Carrito);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  afterEach(() => sessionStorage.clear());

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('Actualiza el total al cambiar la cantidad', () => {
    expect(component.montoTotal()).toBe(4990);

    component.carrito[0].cantidad = 3;
    component.cambiarCantidad(component.carrito[0]);

    expect(component.montoTotal()).toBe(14970);
  });
});
