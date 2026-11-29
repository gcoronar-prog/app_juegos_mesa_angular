import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';

/**
 * @description
 * Componente encargado del manejo del formulario de inicio de sesion.
 */

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  /**
   * Servicio de autenticación
   */
  private auth = inject(Auth);
  /** Servicio de rutas */
  private router = inject(Router);
  /** Constructor de formularios */
  private fb = inject(FormBuilder);

  /**
   * Se utilizan los validators para marcar campos requeridos
   */
  form = this.fb.nonNullable.group({
    correo: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  /**
   * variable que almacena los controles del formulario
   */

  c = this.form.controls;
  /**
   * mensaje de error que se mostrara al usuario
   */

  error = '';

  /**
   * Función que indica si un campo debe mostrarse con error
   * @param campo - Es el campo de ingreso de los datos de usuarios, email y password.
   * @returns - retorna true si el control de los campos es invalido
   */
  mostrarError(campo: string) {
    const control = this.form.get(campo);
    return control?.invalid && control.touched;
  }

  /**
   * Se registra el ingreso del usuario
   * si los datos de las credenciales no corresponden se detiene la ejecucion del metodo y marca los errores correspondientes
   *
   */
  ingresar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    } else {
      const { correo, password } = this.form.getRawValue();
      if (this.auth.login(correo, password)) {
        this.router.navigate(['/']);
      } else {
        this.error = 'Usuario o contraseña incorrectos';
      }
    }
  }
}
