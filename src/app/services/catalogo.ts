import { Injectable, signal } from '@angular/core';
import { Producto, PRODUCTOS } from '../data/productos';

@Injectable({ providedIn: 'root' })
export class Catalogo {
  lista = signal<Producto[]>(
    JSON.parse(localStorage.getItem('productos') ?? 'null') ?? structuredClone(PRODUCTOS),
  );

  buscar(id?: string) {
    return this.lista().find((p) => p.id === id);
  }

  guardar(producto: Producto) {
    const lista = this.lista();
    const existe = lista.some((p) => p.id === producto.id);
    this.actualizar(
      existe ? lista.map((p) => (p.id == producto.id ? producto : p)) : [...lista, producto],
    );
  }

  eliminar(id: string) {
    this.actualizar(this.lista().filter((p) => p.id !== id));
  }

  actualizar(lista: Producto[]) {
    this.lista.set(lista);
    localStorage.setItem('productos', JSON.stringify(lista));
  }
}
