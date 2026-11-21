import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Producto } from './producto';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';

describe('Producto', () => {
  let component: Producto;
  let fixture: ComponentFixture<Producto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Producto],
      providers: [provideRouter(routes)],
    }).compileComponents();

    fixture = TestBed.createComponent(Producto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
