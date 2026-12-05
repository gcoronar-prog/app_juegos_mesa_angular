import { inject, Injectable, signal } from '@angular/core';
import { Producto } from '../data/productos';
import { JsonService } from '../json-service';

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

  /** Funcion para agregar un producto nuevo
   * @param producto Campo del producto a guardar
   */
  guardar(producto: Producto) {
    const existe = this.lista().some((p) => p.id === producto.id);
    this.lista.update((lista) =>
      existe ? lista.map((p) => (p.id === producto.id ? producto : p)) : [...lista, producto],
    );
    const peticion = existe ? this.api.editProducto(producto) : this.api.insertProducto(producto);
    peticion.subscribe({ error: () => this.errorServer() });
  }

  /** Funcion que elimina el producto mediante su id */
  eliminar(id: number) {
    this.lista.update((lista) => lista.filter((p) => p.id !== id));

    this.api.deleteProducto(id).subscribe({ error: () => this.errorServer() });
  }

  /**Funcion que sirve para actualizar la lista de productos
   * se almacenan en base de datos simulada con JSON-server
   * @param lista - lista de productos a actualizar
   * @returns void
   */
  actualizar(lista: Producto[]) {
    const listado = this.lista();
    this.lista.set(lista);
    for (const p of lista) {
      const existe = listado.find((a) => a.id === p.id);
      if (JSON.stringify(existe) !== JSON.stringify(p)) {
        this.api.editProducto(p).subscribe({ error: () => this.errorServer() });
      }
    }
  }
  /**
   * FUncion que muestra un mensaje en caso de error de conexion con el servidor
   */
  private errorServer() {
    alert('Error al conectar con el servidor');
  }
}
