import { Component, computed, inject, input, signal } from '@angular/core';
import { Producto } from '../../data/productos';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';
import { Compras } from '../../services/compras';
import { Catalogo } from '../../services/catalogo';

/**
 * @description
 * En este componente se dividen los productos de la capa de datos segun su categoria
 * Categorias:tcg,rol,wargames y accesorios
 *
 */
@Component({
  imports: [RouterLink],
  selector: 'app-categoria',
  styleUrl: './categoria.scss',
  templateUrl: './categoria.html',
})
export class Categoria {
  /**
   * Servicio de autenticación
   */
  protected auth = inject(Auth);
  /** Servicio de compras */
  private compras = inject(Compras);
  /** Servicio de rutas */
  private router = inject(Router);

  /** Servicio del catalogo */
  private catalogo = inject(Catalogo);

  /**
   * id de la categoria que se recibe desde la URL
   */
  id = input<string>();

  /**
   * Productos de la categoria indicada en la URL
   * se calcula nuevamente el filtro de productos al cambiar la id
   */
  productos = computed(() => this.catalogo.lista().filter((p) => p.categoria === this.id()));

  /**
   * Id del producto recién agregado para mostrar el aviso
   */
  agregado = signal(0);

  /**
   * Se muestra si el producto esta agotado
   * @param id - identificador de los productos
   * @returns retorna true cuando el producto tiene stock 0
   */
  productoAgotado(id: number) {
    const itemAgregado = this.compras.getCarrito().find((i) => i.id === id)?.cantidad ?? 0;
    return itemAgregado >= this.compras.stockDisponible(id);
  }

  /**
   * Se agrega al carro de compras el producto elegido por el usuario
   * @param produ - Producto seleccionado por el usuario
   *
   */
  agregarProducto(produ: Producto) {
    /*
     se identifica si se inicio sesión
      si no se inicia sesion redirige al pagina de login
     */
    if (!this.auth.sesion()) {
      this.router.navigate(['/login']);
      return;
    }

    if (this.productoAgotado(produ.id)) return; //detiene la función si esta el producto agotado
    this.compras.agregarProducto(produ);
    this.agregado.set(produ.id);
    setTimeout(() => this.agregado.set(0), 1000);
  }
}
