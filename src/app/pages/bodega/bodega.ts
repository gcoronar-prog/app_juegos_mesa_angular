import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PRODUCTOS } from '../../data/productos';
import { Producto } from '../producto/producto';

/**
 * @description
 * Este componente muestra la bodega/inventario de productos
 * solo el usuario con privilegios de administrador puede acceder a esta sección
 */

@Component({
  imports: [FormsModule],
  selector: 'app-bodega',
  styleUrl: './bodega.scss',
  templateUrl: './bodega.html',
})
export class /**
 * @type stockMinimo - la cantidad minima de stock asignada antes de dar alerta de poco stock
 * @type inventario - Toma los datos almacenados de forma estatica en el archivo productos.ts
 * @type guardado - marca verdadero para definir en el codigo que se guardo la informacion del stock de los productos.
 */
Bodega {
  stockMinimo = 5;
  inventario = PRODUCTOS;
  guardado = false;

  constructor() {
    this.stockReemplazo();
  }

  /**
   * metodo que reemplaza el stock existente por uno nuevo
   * si un producto no tiene stock guardado, se queda con el valor de productos.ts
   *
   */
  stockReemplazo() {
    const stockGuardado: Record<string, number> = JSON.parse(localStorage.getItem('stock') ?? '{}');
    for (const pro of this.inventario) {
      pro.stock = stockGuardado[pro.id] ?? pro.stock;
    }
  }

  /**
   * Se buscan los productos con stock minimo.
   * @returns - devuelve el inventario filtrando los datos que son menores o iguales al stock minimo declarado.
   */
  pocasUnidades() {
    return this.inventario.filter((p) => p.stock <= this.stockMinimo);
  }

  /**
   * guarda el stock nuevo en localStorage al marcar guardado como true
   *
   */
  guardarStock() {
    const stock = Object.fromEntries(this.inventario.map((p) => [p.id, p.stock ?? 0]));
    localStorage.setItem('stock', JSON.stringify(stock));
    this.guardado = true;
  }
}
