import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Menu } from './menu';

describe('Menu', () => {
  let component: Menu;
  let fixture: ComponentFixture<Menu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Menu],
      providers: [provideRouter([])], // el menú usa routerLink
    }).compileComponents();

    fixture = TestBed.createComponent(Menu);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('Muestra las opciones de administrador cuando el padre entrega una sesión admin', async () => {
    fixture.componentRef.setInput('sesion', { usuario: 'admin', rol: 'admin' });
    await fixture.whenStable();

    const texto = fixture.nativeElement.textContent;
    expect(texto).toContain('Bodega');
    expect(texto).not.toContain('Carrito Compras');
  });

  it('Avisa al padre al presionar Cerrar sesión', async () => {
    fixture.componentRef.setInput('sesion', { usuario: 'cliente', rol: 'cliente' });
    await fixture.whenStable();
    spyOn(component.salir, 'emit');

    const boton: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    boton.click();

    expect(component.salir.emit).toHaveBeenCalled();
  });
});
