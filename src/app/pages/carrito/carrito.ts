import { Component, inject, signal } from '@angular/core';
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
   * Indica que se realizo la compra, muestra el mensaje de pago exitoso
   */
  pagado = signal(false);

  /**
   * Calcula el total a pagar del carrito.
   * @returns El total a pagar de los productos en el carrito de compras
   */
  montoTotal() {
    return this.carrito.reduce((suma, i) => suma + i.precio * (i.cantidad || 0), 0);
  }

  /**
   * el metodo muestra el stock de los items disponibles
   * @param item - se obtiene el item que esta ingresado en el carro de compras
   * @returns  - retorna el numero de stock de acuerdo al prodcucto encontrado
   */
  stock(item: ItemCarrito) {
    return this.compras.stockDisponible(item.id);
  }

  /**
   * Indica si la cantidad deseada supera el stock disponible en la tienda
   * @param item - se obtiene el item que esta ingresado en el carro de compras
   * @returns - devuelve true si el stock es menor que la cantidad elegida por el usuario
   */
  faltaStock(item: ItemCarrito) {
    return item.cantidad > this.stock(item);
  }

  /**
   * cambia la cantidad de stock del producto alojado en el carro de compras
   * @param - productos seleccionados por el usuario
   */
  cambiarCantidad(item: ItemCarrito) {
    item.cantidad = Math.max(1, Math.floor(item.cantidad) || 1);
    this.compras.guardarCarrito(this.carrito);
  }

  /**
   * El usuario elimina los productos seleccionados
   * @param item - productos seleccionados por el usuario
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
    this.compras.realizarCompra(this.carrito, this.montoTotal()).subscribe({
      next: (ok) => {
        if (!ok) return;
        this.carrito = [];
        this.pagado.set(true);
      },
      error: () => alert('No se pudo conectar con el servidor. La compra no pudo realizarse'),
    });
  }
}
