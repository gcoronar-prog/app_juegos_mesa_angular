import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Compras, ItemCarrito } from '../../services/compras';

/**
 * @description
 * Componente que sirve de carrito de compras
 * se puede actualizar el monto de las compras y eliminar productos.
 */

@Component({
  imports: [FormsModule],
  selector: 'app-carrito',
  styleUrl: './carrito.scss',
  templateUrl: './carrito.html',
})
export class Carrito {
  /**
   * Se llama al servicio de compras.ts
   */
  private compras = inject(Compras);
  /**
   * carrito - se llama al metodo getCarrito() ubicado en el servicio de compras.ts
   *
   */
  carrito: ItemCarrito[] = this.compras.getCarrito();

  /**
   * pagado - tipo de dato para revisar que producto ya fue pagado por el usuario, si es falso no se ha realizado el pago.
   */
  pagado = false;

  /**
   * Calcula el total a pagar del carrito.
   * @returns -se obtiene el monto total de las compras realizadas
   */
  montoTotal() {
    return this.carrito.reduce((suma, i) => suma + i.precio * (i.cantidad || 0), 0);
  }

  /**
   * el metodo muestra el stock de los items disponibles
   * @param - se obtiene el item que esta ingresado en el carro de compras
   * @returns  - retorna el numero de stock de acuerdo al prodcucto encontrado
   */
  stock(item: ItemCarrito) {
    return this.compras.stockDisponible(item.id);
  }

  /**
   * muestra si la cantidad de stock de un producto es mayor a la cantidad en inventario
   * @param  - se obtiene el item que esta ingresado en el carro de compras
   * @returns - devuelve true si el stock es menor que la cantidad elegida por el usuario
   */
  faltaStock(item: ItemCarrito) {
    return item.cantidad > this.stock(item);
  }

  /**
   * cambia la cantidad de stock del producto agregado al carro de compras
   * @param - productos seleccionados por el usuario
   */
  cambiarCantidad(item: ItemCarrito) {
    item.cantidad = Math.max(1, Math.floor(item.cantidad) || 1);
    this.compras.guardarCarrito(this.carrito);
  }

  /**
   * El usuario elimina los productos seleccionados
   * @param - productos seleccionados por el usuario
   */
  eliminarProducto(item: ItemCarrito) {
    this.carrito = this.carrito.filter((i) => i !== item);
    this.compras.guardarCarrito(this.carrito);
  }

  /**
   * Indica si algún producto supera el stock disponible.
   * @returns - retorna true si algun stock del carrito presenta falta de stock
   */
  faltantes() {
    return this.carrito.some((i) => this.faltaStock(i));
  }

  /**
   * metodo que agrega la compra realizada por el usuario
   * utiliza el servicio de compras y finaliza la compra de los productos
   */
  agregarCompra() {
    if (!this.compras.realizarCompra(this.carrito, this.montoTotal())) return;
    this.carrito = [];
    this.pagado = true;
  }
}
