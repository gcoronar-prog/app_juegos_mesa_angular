import { Injectable, signal } from '@angular/core';
import { Producto, PRODUCTOS } from '../data/productos';

/**
 * @description
 * Servicio que maneja el CRUD de los productos
 * Se guardan en localStorage
 */
@Injectable({ providedIn: 'root' })
export class Catalogo {
  /** lista de productos guardados en localStorage son clonados para su manejo */
  lista = signal<Producto[]>(
    JSON.parse(localStorage.getItem('productos') ?? 'null') ?? structuredClone(PRODUCTOS),
  );

  /** Funcion para buscar el producto mediante su id
   * @param id - id del producto
   * @returns el producto con su id, si no existe marca undefined
   */
  buscar(id?: string) {
    return this.lista().find((p) => p.id === id);
  }

  /** Funcion para agregar un producto nuevo
   * @param producto Campo del producto a guardar
   */
  guardar(producto: Producto) {
    const lista = this.lista();
    const existe = lista.some((p) => p.id === producto.id);
    this.actualizar(
      existe ? lista.map((p) => (p.id == producto.id ? producto : p)) : [...lista, producto],
    );
  }

  /** Funcion que elimina el producto mediante su id */
  eliminar(id: string) {
    this.actualizar(this.lista().filter((p) => p.id !== id));
  }

  /**Funcion que sirve para actualizar la lista de productos
   * se almacenan en localStorage
   */
  actualizar(lista: Producto[]) {
    this.lista.set(lista);
    localStorage.setItem('productos', JSON.stringify(lista));
  }
}
