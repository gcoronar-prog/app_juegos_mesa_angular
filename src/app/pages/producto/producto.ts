import { Component, computed, inject, input, signal } from '@angular/core';
import { PRODUCTOS } from '../../data/productos';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';
import { Compras } from '../../services/compras';
import { Catalogo } from '../../services/catalogo';

/**
 * @description Componente que regula los stocks de los productos ingresados en la capa de datos
 */
@Component({
  imports: [RouterLink],
  selector: 'app-producto',
  styleUrl: './producto.scss',
  templateUrl: './producto.html',
})
export class Producto {
  /** Servicio de autenticación */
  protected auth = inject(Auth);
  /** Servicio de compras */
  private compras = inject(Compras);
  /** Servicio de rutas */
  private router = inject(Router);

  /** Servicio de catalogo */
  private catalogo = inject(Catalogo);

  /**
   * id - variable que obtiene los datos de la URL*/
  id = input<string>();

  /** producto - variable que contiene los datos de los productos por su id*/

  producto = computed(() => this.catalogo.buscar(this.id()));

  /** Indica si el producto se acaba de agregar al carrito, para mostrar el aviso.*/
  agregado = signal(false);

  /**
   * funcion que muestra si el producto se agotó
   * @returns true si los productos tienen stock en 0
   */
  agotado() {
    return this.compras.stockDisponible(this.producto()!.id) === 0;
  }

  /**
   * Funcion para agregar productos al carro
   * @returns - si el usuario no esta con sesion iniciada se redirige a login.html
   */
  agregar() {
    if (!this.auth.sesion()) {
      this.router.navigate(['/login']);
      return;
    }
    if (this.agotado()) return;
    this.compras.agregarProducto(this.producto()!);
    this.agregado.set(true);
  }
}
