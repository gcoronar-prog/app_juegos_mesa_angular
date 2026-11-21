import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Categoria } from './categoria';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';

describe('Categoria', () => {
  let component: Categoria;
  let fixture: ComponentFixture<Categoria>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Categoria],
      providers: [provideRouter(routes)],
    }).compileComponents();

    fixture = TestBed.createComponent(Categoria);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
