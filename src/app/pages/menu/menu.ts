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
  /**Sesion de usuario, sesion activa que entrega el componente padre*/
  sesion = input<{ usuario: string; rol: string } | null>(null);

  /** Evento que avisa al componente padre que el usuario presionó "Cerrar sesión". */
  salir = output();
}
