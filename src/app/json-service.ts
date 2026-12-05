import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Producto } from './data/productos';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
/** Servicio para gestionar las operaciones con la API */
export class JsonService {
  private http = inject(HttpClient); //Inyeccion del servicio HttpCLient
  // Variable que contiene la URL de la API para los productos
  private apiURL = 'http://localhost:3000/productos';

  /**
   * Funcion pra obtener los datos de los productos desde la API
   * @returns Lista de productos
   */
  getJsonData(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.apiURL);
  }

  /**
   * Función para insertar un producto en el sistema
   * @param producto Producto que se insertará en base de datos simulada
   * @returns Observable con producto insertado
   */
  insertProducto(producto: Producto): Observable<Producto> {
    return this.http.post<Producto>(this.apiURL, producto);
  }

  /**
   * Funcion para editar los datos de un producto
   * @param producto Producto que se actualiza
   * @returns Producto actualizado
   */
  editProducto(producto: Producto): Observable<Producto> {
    return this.http.put<Producto>(`${this.apiURL}/${producto.id}`, producto);
  }

  /**
   * Funcion para eliminar un producto
   * @param id id del producto que se desea eliminar
   * @returns confirmacion del producto borrado
   */
  deleteProducto(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiURL}/${id}`);
  }
}
