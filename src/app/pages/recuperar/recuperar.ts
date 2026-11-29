import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';

/**
 * Componente que maneja los ocntroladores para recuperar la contraseña del usuario
 */
@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-recuperar',
  styleUrl: './recuperar.scss',
  templateUrl: './recuperar.html',
})
export class Recuperar {
  /**
   * Servicio de autenticación
   */
  private auth = inject(Auth);
  /**
   * Constructor de formularios
   */
  private fb = inject(FormBuilder);

  /**
   * validacion de correo, revisa si cumple con el formato y que sea requerido
   */
  form = this.fb.nonNullable.group({
    correo: ['', [Validators.required, Validators.email]],
  });

  /**
   * Variable de controles de formulario
   */
  c = this.form.controls;
  /**
   * Variable de mensajes que se mostraran al usuario
   */
  mensaje = '';

  /**
   * variable booleana para verificar coincidencias en localStorage
   */
  existe = false;

  /**
   * funcion para recuperar la contraseña, enviando un mensaje de recuperacion al correo en forma de prueba solo muestra el mensaje
   * @returns termina la funcion si el campo es invalido
   */
  recuperarPass() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    //el correo se formatea para que no existan espacios y este en minusculas

    const buscar = this.c.correo.value.trim().toLowerCase();
    // valida que el correo exista en los registros

    this.existe = this.auth.usuarios.some((u) => u.correo === buscar);

    //envia el mensaje de recuperacion de contraseña si es que existe el correo registrado en localStorage

    this.mensaje = this.existe
      ? `Se envio un enlace para recuperar su contraseña a ${buscar}`
      : 'No hay cuenta registrada con ese correo';
  }
}
