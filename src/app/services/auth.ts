import { Injectable, signal } from '@angular/core';

/**
 * Interface de datos del Usuario
 */
export interface Usuario {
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
const USUARIOS: Usuario[] = [
  { usuario: 'admin', correo: 'admin@calabozos.cl', password: 'Admin123!', rol: 'admin' },
  { usuario: 'cliente', correo: 'cliente@calabozos.cl', password: 'Cliente123!', rol: 'cliente' },
];

/**
 * Clase para manejar la autenticacion de usuarios
 */
@Injectable({ providedIn: 'root' })
export class Auth {
  /**
   * Guarda los usuarios registrados en localStorage
   */
  usuarios: Usuario[] = JSON.parse(localStorage.getItem('usuarios') ?? 'null') ?? USUARIOS;

  /**
   * Guarda los usuarios que inician sesion en sessionStorage
   */
  sesion = signal<{ usuario: string; rol: string } | null>(
    JSON.parse(sessionStorage.getItem('sesion') ?? 'null'),
  );

  /**
   * Funcion de inicio de sesion de usuarios
   * @param correo campo de correo electronico del usuario
   * @param password campo de la contraseña de inicio de sesion del usuario
   * @returns retorna true si coinciden los datos con el usuario registrado en el sistema
   */
  login(correo: string, password: string): boolean {
    /**
     * Busca al usuario y compara los campos con lo almacenado en localStorage
     */
    const encontrado = this.usuarios.find(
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
   * Funcion de registrar al usuario para guardarlo en localStorage
   * @param nuevo campo de Usuario con todos sus datos
   */
  registrar(nuevo: Usuario) {
    this.usuarios.push(nuevo);
    this.guardarUsuario();
  }

  /**
   * Funcion para guardar los datos del usuario en localStorage
   */
  guardarUsuario() {
    localStorage.setItem('usuarios', JSON.stringify(this.usuarios));
  }

  /**
   * Funcion de cerrar sesion del usuario
   */
  cerrarSesion() {
    sessionStorage.removeItem('sesion');
    this.sesion.set(null);
  }
}
