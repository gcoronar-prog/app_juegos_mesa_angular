import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Auth, Usuario } from '../../services/auth';

/**
 *  Funcion que permite la gestion de los usuarios por parte del administrador
 */
@Component({
  imports: [FormsModule],
  selector: 'app-usuarios',
  styleUrl: './usuarios.scss',
  templateUrl: './usuarios.html',
})
export class Usuarios {
  /**
   * Servicio de autenticación
   */
  protected auth = inject(Auth);
  /**
   * variable de mensaje para mostrar a usuarios
   */
  mensaje = '';

  /**
   * Funcion que sirve para mostrar al usuario que inicia sesion en el gestor de usuarios, impide que se elimine a si mismo
   * @param u Usuario que inicia sesion como Administrador
   * @returns true si el usuario que inicia sesion es igual al nombrado en el frontend
   */
  userSelf(u: Usuario) {
    return u.usuario === this.auth.sesion()?.usuario;
  }

  /**
   * Funcion que permite el cambio de rol de los usuarios en el gestor de usuarios del sistema por parte del administrador
   * @param u campo de usuario del sistema
   */
  cambioRol(u: Usuario) {
    this.auth.guardarUsuario();
    this.mensaje = `Ahora ${u.usuario} tiene el rol de ${u.rol === 'admin' ? 'Administrador' : 'Cliente'}`;
  }

  /**
   * Funcion para eliminar a los usuarios que aparecen en la seccion de gestion de usuarios
   * @param u campo que obtiene el usuario
   * @returns si no se elimina el usuario se termina la ejecucion de la funcion
   */
  eliminarUsuario(u: Usuario) {
    if (!confirm(`¿Eliminar usuario ${u.usuario}?`)) return;
    this.auth.usuarios = this.auth.usuarios.filter((x) => x !== u);
    this.auth.guardarUsuario();
    this.mensaje = `Se eliminó al usuario ${u.usuario}`;
  }
}
