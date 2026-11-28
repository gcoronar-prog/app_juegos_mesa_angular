import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { Auth } from './services/auth';

/**
 * Componente principal del sistema
 */
@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  /**
   * Servicio de autenticación
   */
  protected auth = inject(Auth);
  /** Servicio de rutas */
  private router = inject(Router);

  /**
   * función de terminar sesion y volver a pagina principal
   */
  salir() {
    this.auth.cerrarSesion();
    this.router.navigate(['/']);
  }
}
