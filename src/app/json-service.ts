import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Producto } from './data/productos';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class JsonService {
  private http = inject(HttpClient);
  private apiURL = 'http://localhost:3000/productos';

  getJsonData(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.apiURL);
  }

  insertProducto(producto: Producto): Observable<Producto> {
    return this.http.post<Producto>(this.apiURL, producto);
  }

  editProducto(producto: Producto): Observable<Producto> {
    return this.http.put<Producto>(`${this.apiURL}/${producto.id}`, producto);
  }

  deleteProducto(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiURL}/${id}`);
  }
}
