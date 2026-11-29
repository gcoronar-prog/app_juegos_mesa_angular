import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * @description
 * Componente que sirve para el menu desplegable de categorias de la tienda
 * cada parte redirige a la seccion principal de la categoria
 */
@Component({
  imports: [RouterLink],
  selector: 'app-inicio',
  styleUrl: './inicio.scss',
  templateUrl: './inicio.html',
})
export class Inicio {
  /**
   * categorias para los productos
   */
  categorias = [
    { id: 'tcg', nombre: 'Juegos de cartas', imagen: 'img/tcg.jpg' },
    { id: 'rol', nombre: 'Juegos de rol', imagen: 'img/rol.jpg' },
    { id: 'wargames', nombre: 'Wargames y estrategia', imagen: 'img/wargames.jpg' },
    { id: 'accesorios', nombre: 'Accesorios', imagen: 'img/accesorios.jpg' },
  ];
}
