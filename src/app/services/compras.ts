import { inject, Injectable } from '@angular/core';
import { Auth } from './auth';
import { Producto } from '../data/productos';
import { Catalogo } from './catalogo';
import { map, of } from 'rxjs';

/**
 * Interface de los productos que se almacenaran en el carrito
 */
export interface ItemCarrito {
  /** id del item del carro de compras */
  id: number;
  /** nombre del producto agregado */
  nombre: string;
  /** Precio del producto comprado */
  precio: number;
  /** Cantidad de productos comprados */
  cantidad: number;
}

/**
 * Interface para el historial de compra del usuario
 */
export interface Compra {
  /** Fecha de la compra */
  fecha: string;
  /** productos comprados */
  productos: ItemCarrito[];
  /** cantidad total del precio de los productos */
  total: number;
}

/**
 * @description clase que almacena los datos necesarios para procesar las compras de productos,
 * ademas de gestionar el carro de compras y el historial de compras
 */
@Injectable({ providedIn: 'root' })
export class Compras {
  /** Servicio de autenticación */
  private auth = inject(Auth);

  /** Servicio de catalogo */
  private catalogo = inject(Catalogo);

  /**
   * Funcion para armar la clave de localStorage para los datos del usuario conectado,
   * @param tipo Dato que se quiere guardar o leer 'carrito' o 'historial'.
   * @returns La clave, por ejemplo 'carrito_cliente'.
   */
  private claveUsuario(tipo: 'carrito' | 'historial') {
    return `${tipo}_${this.auth.sesion()?.usuario}`;
  }

  /**
   * Función para obtener el carrito del usuario
   * @returns datos del carrito correspondiente al usuario conectado
   */
  getCarrito(): ItemCarrito[] {
    return JSON.parse(localStorage.getItem(this.claveUsuario('carrito')) ?? '[]');
  }

  /**
   * Funcion que guarda los productos seleccionados por el usuario en localStorage
   * @param carrito campo de productos
   */
  guardarCarrito(carrito: ItemCarrito[]) {
    localStorage.setItem(this.claveUsuario('carrito'), JSON.stringify(carrito));
  }

  /**
   * Funcion para agregar productos al carro de compras
   * @param produ campo de Producto con todos sus datos
   */
  agregarProducto(produ: Producto) {
    const carrito = this.getCarrito();
    const item = carrito.find((i) => i.id === produ.id);
    if ((item?.cantidad ?? 0) >= this.stockDisponible(produ.id)) return;
    if (item) {
      item.cantidad++;
    } else {
      carrito.push({ id: produ.id, nombre: produ.nombre, precio: produ.precio, cantidad: 1 });
    }
    this.guardarCarrito(carrito);
  }

  /**
   * Funcion para realizar la compra de los productos del carro de compras
   * @param carrito campo con productos del carro de compra
   * @param total valor total de la compra
   * @returns Observable con true si la compra se realizó, false si falta stock
   */
  realizarCompra(carrito: ItemCarrito[], total: number) {
    if (carrito.some((i) => i.cantidad > this.stockDisponible(i.id))) return of(false);

    return this.quitarStock(carrito).pipe(
      map(() => {
        const historial = this.getHistorial();
        historial.push({
          fecha: new Date().toLocaleDateString('es-CL'),
          productos: carrito,
          total,
        });
        localStorage.setItem(this.claveUsuario('historial'), JSON.stringify(historial));
        this.guardarCarrito([]);
        return true;
      }),
    );
  }

  /**
   * Funcion para que al quitar el stock desde el inventario no se pueda comprar el producto
   * @param carrito campo con los datos de los Productos del carro de compras
   */
  private quitarStock(carrito: ItemCarrito[]) {
    return this.catalogo.actualizar(
      this.catalogo.lista().map((p) => {
        const item = carrito.find((i) => i.id === p.id);
        return item ? { ...p, stock: Math.max(0, p.stock - item.cantidad) } : p;
      }),
    );
  }

  /**
   * Funcion que obtiene las unidades disponibles de un producto
   * @param id Identificador del producto.
   * @returns Cantidad disponible o 0 si el producto no existe.
   */
  stockDisponible(id: number): number {
    return this.catalogo.buscar(id)?.stock ?? 0;
  }

  /**
   * Funcion para mostrar el historial de compras de cada usuario
   * @returns se obtiene el historial de compras del usuario
   */
  getHistorial() {
    return JSON.parse(localStorage.getItem(this.claveUsuario('historial')) ?? '[]');
  }
}
