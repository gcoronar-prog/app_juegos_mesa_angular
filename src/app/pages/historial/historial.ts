import { Component, inject } from '@angular/core';
import { Compras } from '../../services/compras';

/**
 * @description
 * componente que muestra el historial de compras de cada usuario
 */
@Component({
  imports: [],
  selector: 'app-historial',
  styleUrl: './historial.scss',
  templateUrl: './historial.html',
})
export class Historial {
  /**
   * Se llama al servicio de compras y se muestra el historial
   * se ordenan de mas reciente a mas antigua
   */
  historial = inject(Compras).getHistorial().reverse();
}
