import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Auth } from '../../services/auth';

/**
 * funcion de validacion
 * se encarga de validar que la fecha ingresada por el usuario
 * se calcula si la fecha de nacimiento del usuario es mayor o igual a 13 años
 * @param control - control de validacion
 * @returns si el valor calculado es mayor a 13 muestra true sino da valor null
 */

function mayorDe13(control: AbstractControl): ValidationErrors | null {
  const hoy = new Date();
  const mes = String(hoy.getMonth() + 1).padStart(2, '0');
  const dia = String(hoy.getDate()).padStart(2, '0');
  const limite = `${hoy.getFullYear() - 13}-${mes}-${dia}`;
  return control.value && control.value > limite ? { menor13: true } : null;
}

/**
 * Validador de contraseñas iguales
 * @param form - formulario que contiene los valores de password y de repetir el password
 * @returns - retorna true si los valores son diferentes y null si coinciden las contraseñas ingresadas
 */
function passwordIgual(form: AbstractControl): ValidationErrors | null {
  return form.get('password')?.value === form.get('repetir')?.value ? null : { diferentes: true };
}

/**
 * Componente en el que se registran los datos del usuario para crear una cuenta en el sitio
 */
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-registro',
  styleUrl: './registro.scss',
  templateUrl: './registro.html',
})
export class Registro {
  /** Servicio de autenticación */
  private auth = inject(Auth);
  /** Constructor de formularios */
  private fb = inject(FormBuilder);

  /** mensaje que se mostrara al usuario */
  mensaje = '';

  /**
   * Validaciones de grupo de los campos del formulario
   *  nombre y apellido tienen los mismos validadores, para que sean datos requeridos y que sean solo texto
   * fechaNacimiento cuenta con validador de requerido y el calculo para aceptar fechas de nacimiento de hacer 13 años
   * usuario valida que sea requerido y que no este repetido en el localStorage
   * correo valida que el correo sea requerido, que tenga el formato de email y que no este repetido el correo en el localStorage
   * password el valor de password debe ser requerido, tener una cantidad minima de 6 caracteres y un maximo de 18.
   * repetir valida que la contraseña repetida sea requerida
   * direccion no tiene validadores porque es un valor opcional
   * passwordIgual valida que las contraseñas en los campos password y repetir sean iguales
   */
  form = this.fb.nonNullable.group(
    {
      nombre: ['', [Validators.required, Validators.pattern(/^\p{L}+([ '-]\p{L}+)*$/u)]],
      apellido: ['', [Validators.required, Validators.pattern(/^\p{L}+([ '-]\p{L}+)*$/u)]],
      fechaNacimiento: ['', [Validators.required, mayorDe13]],
      usuario: ['', [Validators.required, this.userRepetido('usuario')]],
      correo: ['', [Validators.required, Validators.email, this.userRepetido('correo')]],
      password: [
        '',
        [
          Validators.required,
          Validators.minLength(6),
          Validators.maxLength(18),
          Validators.pattern(/^(?=.*\d)(?=.*\p{Lu}).+$/u),
        ],
      ],
      repetir: ['', Validators.required],
      direccion: [''],
    },
    { validators: passwordIgual },
  );

  /** variable que almacena los controles del formulario */
  c = this.form.controls;

  /**
   * Funcion que identifica si el usuario ya existe en localStorage
   * @param campo se definen como usuario o correo para identificar el usuario repetido
   * @returns true si el valor del campo esta repetido en el sistema
   */
  private userRepetido(campo: 'usuario' | 'correo') {
    return (control: AbstractControl): ValidationErrors | null => {
      const valor = String(control.value).trim().toLowerCase();
      return this.auth.usuarios.some((u) => u[campo].toLowerCase() === valor)
        ? { repetido: true }
        : null;
    };
  }

  /**
   * Funcion para mostrar error en los campos invalidos
   * @param campo campo del formulario
   * @returns true si el campo del form es invalido
   */
  mostrarError(campo: string) {
    const control = this.form.get(campo);
    return control?.invalid && control.touched;
  }

  /**
   * Funcion que registra los campos del formulario y los guarda en localStorage
   * @returns si el formulario tiene campos invalidos se termina la funcion sin registrar los campos en el sistema
   */
  registrar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const d = this.form.getRawValue();
    this.auth.registrar({
      usuario: d.usuario.trim(),
      correo: d.correo.trim().toLowerCase(),
      password: d.password,
      nombre: d.nombre.trim(),
      apellido: d.apellido.trim(),
      fechaNacimiento: d.fechaNacimiento,
      direccion: d.direccion.trim(),
      rol: 'cliente',
    });
    this.mensaje = `El usuario ${d.usuario} ha sido registrado`;
    this.form.reset();
  }
}
