import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Componente para manejar el menu
 */
@Component({
  imports: [RouterLink],
  selector: 'app-menu',
  styleUrl: './menu.scss',
  templateUrl: './menu.html',
})
export class Menu {
  /**Sesion de usuario, verifica que este el campo usuario y rol sino marca null */
  sesion = input<{ usuario: string; rol: string } | null>(null);

  /** Cerrar el menu y volver al menu principal */
  salir = output();
}
