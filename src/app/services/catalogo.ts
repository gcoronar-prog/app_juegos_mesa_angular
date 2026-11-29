import { Injectable, signal } from '@angular/core';
import { Producto, PRODUCTOS } from '../data/productos';

/**
 * Componente que maneja el crud de los productos, de momento guarda los datos en localStorage
 */
@Injectable({ providedIn: 'root' })
export class Catalogo {
  /** lista de productos guardados en localStorage son clonados para su manejo */
  lista = signal<Producto[]>(
    JSON.parse(localStorage.getItem('productos') ?? 'null') ?? structuredClone(PRODUCTOS),
  );

  /** Funcion para buscar el producto mediante su id
   * @param id - id del producto
   * @returns true si encuentra el producto buscado tiene la misma id que el campo id:string
   */
  buscar(id?: string) {
    return this.lista().find((p) => p.id === id);
  }

  /** Funcion para guardar los productos nuevos creados por el administrador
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

  /**Funcion que sirve para actualizar los datos de un producto existente en el sistema */
  actualizar(lista: Producto[]) {
    this.lista.set(lista);
    localStorage.setItem('productos', JSON.stringify(lista));
  }
}
