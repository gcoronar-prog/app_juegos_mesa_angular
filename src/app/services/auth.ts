import { inject, Injectable, signal } from '@angular/core';
import { JsonService } from '../json-service';

/**
 * Interface de datos del Usuario
 */
export interface Usuario {
  /** ID del usuario*/
  id: number;
  /**
   * Nombre de usuario
   */
  usuario: string;
  /** Direccion de correo ingresada por el usuario */
  correo: string;
  /** contraseña del usuario */
  password: string;
  /** rol del usuario. Puede ser solo 'admin' o 'cliente' */
  rol: 'admin' | 'cliente';
  /** Nombre propio del usuario */
  nombre?: string;
  /** apellido del usuario */
  apellido?: string;
  /** Fecha de nacimiento del usuario */
  fechaNacimiento?: string;
  /** Direccion donde se despacharan los productos */
  direccion?: string;
}

/**
 * Datos de inicio de sesion de usuarios predefinidos
 */

/**
 * Clase para manejar la autenticacion de usuarios
 */
@Injectable({ providedIn: 'root' })
export class Auth {
  /** Inyección del servicio JsonService */
  private api = inject(JsonService);

  /**
   * Usuarios cargados desde json-server
   */
  usuarios = signal<Usuario[]>([]);

  /**
   * Sesión de usuario activa
   */
  sesion = signal<{ usuario: string; rol: string } | null>(
    JSON.parse(sessionStorage.getItem('sesion') ?? 'null'),
  );

  constructor() {
    this.api.getUsers().subscribe({
      next: (usuarios) => this.usuarios.set(usuarios),
      error: () => this.errorServer(),
    });
  }

  /**
   * Funcion de inicio de sesion de usuarios
   * @param correo campo de correo electronico del usuario
   * @param password campo de la contraseña de inicio de sesion del usuario
   * @returns retorna true si coinciden los datos con el usuario registrado en el sistema
   */
  login(correo: string, password: string): boolean {
    //Busca al usuario y compara los campos con lo almacenado en json-server
    const encontrado = this.usuarios().find(
      (u) => u.correo === correo.trim().toLowerCase() && u.password === password,
    );
    // si no se encuentra el usuario retorna false y termina la ejecucion de la funcion
    if (!encontrado) return false;
    //Con el usuario encontrado se almacenan los datos en sessionStorage
    const sesion = { usuario: encontrado.usuario, rol: encontrado.rol };
    sessionStorage.setItem('sesion', JSON.stringify(sesion));
    this.sesion.set(sesion);
    return true;
  }

  /**
   * Funcion de registrar al usuario para guardarlo en json-server
   * @param nuevo campo de Usuario con todos sus datos
   */
  registrar(nuevo: Omit<Usuario, 'id'>) {
    const usuario = { ...nuevo, id: Math.max(0, ...this.usuarios().map((u) => u.id)) + 1 };
    this.usuarios.update((lista) => [...lista, usuario]);
    this.api.insertUsers(usuario).subscribe({ error: () => this.errorServer() });
  }

  /**
   * Funcion para guardar los datos del usuario en json-server
   */
  guardarUsuario(usuario: Usuario) {
    this.usuarios.update((lista) => lista.map((u) => (u.id === usuario.id ? usuario : u)));
    this.api.editUsers(usuario).subscribe({ error: () => this.errorServer() });
  }

  /**
   * FUncion para eliminar al usuario
   * @param id identificador del usuario
   */
  eliminarUsuario(id: number) {
    this.usuarios.update((lista) => lista.filter((u) => u.id !== id));
    this.api.deleteUsers(id).subscribe({ error: () => this.errorServer() });
  }

  /**
   * mensaje de error de conexion con el servidor
   */
  private errorServer() {
    alert('Error al conectar con el servidor');
  }

  /**
   * Funcion de cerrar sesion del usuario
   */
  cerrarSesion() {
    sessionStorage.removeItem('sesion');
    this.sesion.set(null);
  }
}
