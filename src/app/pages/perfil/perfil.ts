import { Component, computed, effect, inject } from '@angular/core';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';

/**
 * funcion de validacion
 * se encarga de validar que la fecha ingresada por el usuario
 * se calcula si la fecha de nacimiento del usuario es mayor o igual a 13 años
 * @param control - control de validacion
 * @returns {menor13: true} si la persona tiene menos de 13 años, sino marca null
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
 * @returns {diferentes:true} si el valor no coinciden
 */
function passwordIgual(form: AbstractControl): ValidationErrors | null {
  return form.get('password')?.value === form.get('repetir')?.value ? null : { diferentes: true };
}

/**
 * Componente que controla el Perfil del usuario
 * el usuario que inicia sesion puede modificar sus datos en esta parte
 */
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-perfil',
  styleUrl: './perfil.scss',
  templateUrl: './perfil.html',
})
export class Perfil {
  /** Servicio de autenticación */
  private auth = inject(Auth);
  /** Servicio de rutas */
  private router = inject(Router);
  /** Constructor de formularios */
  private fb = inject(FormBuilder);

  /**
   * variable que almacena el usuario actual que inicia sesion
   */
  actual = computed(() =>
    this.auth.usuarios().find((u) => u.usuario === this.auth.sesion()?.usuario),
  );

  /**
   * variable boolean que se mantiene en false, si es true se habilitan los campos de modificacion de datos
   */
  editar = false;
  /**
   * variable que esta vacia, cambia para mostrar confirmacion de cambios
   */
  mensaje = '';

  /**
   * agrupacion de validadores
   */
  form = this.fb.nonNullable.group(
    {
      nombre: [
        this.actual()?.nombre ?? '',
        [Validators.required, Validators.pattern(/^\p{L}+([ '-]\p{L}+)*$/u)],
      ],
      apellido: [
        this.actual()?.apellido ?? '',
        [Validators.required, Validators.pattern(/^\p{L}+([ '-]\p{L}+)*$/u)],
      ],
      fechaNacimiento: [this.actual()?.fechaNacimiento ?? '', [Validators.required, mayorDe13]],
      correo: [
        this.actual()?.correo ?? '',
        [Validators.required, Validators.email, this.correoDeOtro.bind(this)],
      ],
      password: [
        this.actual()?.password ?? '',
        [
          Validators.required,
          Validators.minLength(6),
          Validators.maxLength(18),
          Validators.pattern(/^(?=.*\d)(?=.*\p{Lu})(?=.*[^\p{L}\d\s]).+$/u),
        ],
      ],
      repetir: [this.actual()?.password ?? '', Validators.required],
      direccion: [this.actual()?.direccion ?? ''],
    },
    { validators: passwordIgual },
  );

  /**
   * variable de controles del formulario
   */
  c = this.form.controls;

  /**
   * Si no hay sesión iniciada redirige al login
   */
  constructor() {
    // con F5 los usuarios llegan después del GET: llena el formulario cuando estén
    effect(() => {
      const u = this.actual();
      if (u) this.form.patchValue({ ...u, repetir: u.password });
    });
  }

  /**
   * funcion que valida si se ingresa un correo ya existente
   * @param control - es el campo del correo ingresado por el usuario
   * @returns {repetido: true} si existe un usuario con el correo ingresado
   */
  private correoDeOtro(control: AbstractControl): ValidationErrors | null {
    const valor = String(control.value).trim().toLowerCase();
    return this.auth.usuarios().some((u) => u.id !== this.actual()?.id && u.correo === valor)
      ? { repetido: true }
      : null;
  }

  /**
   * funcion que muestra error si los campos no cumplen los requisitos o son invalidos
   * @param campo - corresponde a los campos de ingreso de datos
   * @returns retorna true si los campos son invalidos.
   */
  mostrarError(campo: string) {
    const control = this.form.get(campo);
    return control?.invalid && control.touched;
  }

  /**
   * Habilita los campos del formulario para poder editarlos
   */
  modificarDatos() {
    this.editar = true;
    this.mensaje = '';
  }

  /**
   * Funcion para guardar los datos.
   * si los datos del formulario son invalidos se termina de ejecutar la funcion y no guarda lo ingresado,
   * mostrando los errores.
   */
  guardarDatos() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const d = this.form.getRawValue();
    this.auth.guardarUsuario({
      ...this.actual()!,
      nombre: d.nombre.trim(),
      apellido: d.apellido.trim(),
      fechaNacimiento: d.fechaNacimiento,
      correo: d.correo.trim().toLowerCase(),
      password: d.password,
      direccion: d.direccion.trim(),
    });

    this.editar = false;
    this.mensaje = 'Datos guardados correctamente';
  }
}
