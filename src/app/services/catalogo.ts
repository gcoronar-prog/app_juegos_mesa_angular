import { inject, Injectable, signal } from '@angular/core';
import { Producto } from '../data/productos';
import { JsonService } from '../json-service';
import { defaultIfEmpty, forkJoin, tap } from 'rxjs';

/**
 * @description
 * Servicio que maneja el CRUD de los productos
 * Se guardan en base de datos simulada con JSON-server
 */
@Injectable({ providedIn: 'root' })
export class Catalogo {
  private api = inject(JsonService);
  /** lista de productos guardados en json-server */
  lista = signal<Producto[]>([]);

  constructor() {
    this.api.getJsonData().subscribe({
      next: (productos) => this.lista.set(productos),
      error: () => this.errorServer(),
    });
  }

  /** Funcion para buscar el producto mediante su id
   * @param id - id del producto
   * @returns el producto con su id, si no existe marca undefined
   */
  buscar(id?: number) {
    return this.lista().find((p) => p.id === id);
  }

  /** Funcion para agregar y modificar un producto
   * @param producto Campo del producto a guardar
   */
  guardar(producto: Producto) {
    const existe = this.lista().some((p) => p.id === producto.id);
    const peticion = existe ? this.api.editProducto(producto) : this.api.insertProducto(producto);

    return peticion.pipe(
      tap((g) =>
        this.lista.update((l) => (existe ? l.map((p) => (p.id === g.id ? g : p)) : [...l, g])),
      ),
    );
  }

  /** Funcion que elimina el producto mediante su id */
  eliminar(id: number) {
    return this.api
      .deleteProducto(id)
      .pipe(tap(() => this.lista.update((lista) => lista.filter((p) => p.id !== id))));
  }

  /**Funcion que sirve para actualizar la lista de productos
   * se almacenan en base de datos simulada con JSON-server
   * @param lista - lista de productos a actualizar
   * @returns Observable
   */
  actualizar(lista: Producto[]) {
    const listado = this.lista();
    const cambio = lista.filter(
      (p) => JSON.stringify(listado.find((a) => a.id === p.id)) !== JSON.stringify(p),
    );
    return forkJoin(cambio.map((p) => this.api.editProducto(p))).pipe(
      defaultIfEmpty([]),
      tap(() => this.lista.set(lista)),
    );
  }
  /**
   * Función que muestra un mensaje en caso de error de conexion con el servidor
   */
  private errorServer() {
    alert('Error al conectar con el servidor');
  }
}
