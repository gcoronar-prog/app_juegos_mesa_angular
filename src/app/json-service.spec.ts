import { TestBed } from '@angular/core/testing';
import { JsonService } from './json-service';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Producto } from './data/productos';

describe('JsonService', () => {
  let service: JsonService;
  let http: HttpTestingController;
  const URL = 'http://localhost:3000/productos';
  const catan = { id: 1, nombre: 'Catan', categoria: 'wargames', precio: 39990 } as Producto;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(JsonService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('Se obtienen los datos con GET', () => {
    let productos: Producto[] | undefined;
    service.getJsonData().subscribe((data) => (productos = data));
    const req = http.expectOne(URL);
    expect(req.request.method).toBe('GET');
    req.flush([catan]);
    expect(productos).toEqual([catan]);
  });

  it('Crea un producto con POST', () => {
    service.insertProducto(catan).subscribe();
    const req = http.expectOne(URL);
    expect(req.request.method).toBe('POST');
    req.flush(catan);
  });

  it('Editar producto con PUT', () => {
    service.editProducto({ ...catan, stock: 20 }).subscribe();
    const req = http.expectOne(`${URL}/1`);
    expect(req.request.method).toBe('PUT');
    req.flush({});
  });

  it('Eliminar producto con DELETE', () => {
    service.deleteProducto(1).subscribe();
    const req = http.expectOne(`${URL}/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush({});
  });
});
