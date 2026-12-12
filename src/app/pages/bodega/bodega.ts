import { Component, inject, linkedSignal, signal } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Producto } from '../../data/productos';
import { Catalogo } from '../../services/catalogo';

/**
 * @description
 * Mantenedor de productos y del inventario.
 * Solo el administrador puede acceder: crea, modifica y elimina productos, y ajusta el stock.
 */
@Component({
  imports: [FormsModule, ReactiveFormsModule],
  selector: 'app-bodega',
  styleUrl: './bodega.scss',
  templateUrl: './bodega.html',
})
export class Bodega {
  /** Servicio con el catálogo de productos. */
  private catalogo = inject(Catalogo);
  /** Constructor de formularios reactivos. */
  private fb = inject(FormBuilder);

  /** Cantidad mínima de stock antes de mostrar la alerta de poco stock. */
  stockMinimo = 5;

  /** Copia del catálogo que se edita en la tabla; se guarda al presionar "Guardar stock". */
  inventario = linkedSignal(() => structuredClone(this.catalogo.lista()));

  /** Indica si el stock se guardó correctamente. */
  guardado = signal(false);

  /** Mensaje de error cuando algún stock no es válido. */
  error = '';

  /** Mensaje de confirmación al crear, modificar o eliminar un producto. */
  mensaje = signal('');

  /** Categorías disponibles para el selector del formulario. */
  categorias = [
    { id: 'tcg', nombre: 'Juegos de cartas' },
    { id: 'rol', nombre: 'Juegos de rol' },
    { id: 'wargames', nombre: 'Wargames y estrategia' },
    { id: 'accesorios', nombre: 'Accesorios' },
  ];

  /**
   * Formulario para crear o modificar un producto.
   * Si id está vacío se crea un producto nuevo; si tiene valor, se modifica ese producto.
   */
  form = this.fb.nonNullable.group({
    id: [0],
    nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(80)]],
    categoria: ['', Validators.required],
    precio: [0, [Validators.required, Validators.min(1), Validators.pattern(/^\d+$/)]],
    stock: [0, [Validators.required, Validators.min(0), Validators.pattern(/^\d+$/)]],
    imagen: ['', Validators.required],
    descripcion: ['', [Validators.required, Validators.minLength(10)]],
  });

  /** Acceso corto a los controles del formulario. */
  c = this.form.controls;

  /**
   * Indica si un campo debe mostrarse con error.
   * @param campo Nombre del control del formulario.
   * @returns true si el campo es inválido y el usuario ya lo tocó.
   */
  mostrarError(campo: string) {
    const control = this.form.get(campo);
    return control?.invalid && control.touched;
  }

  /**
   * Busca los productos con poco stock.
   * @returns Los productos cuyo stock es menor o igual al stock mínimo.
   */
  pocasUnidades() {
    return this.inventario().filter((p) => p.stock <= this.stockMinimo);
  }

  /**
   * Guarda el stock editado en la tabla, si todos los valores son enteros y no negativos.
   */
  guardarStock() {
    if (!this.inventario().every((p) => Number.isInteger(p.stock) && p.stock >= 0)) {
      this.error = 'El stock debe ser un número entero mayor o igual a 0.';
      this.guardado.set(false);
      return;
    }
    this.error = '';
    this.catalogo.actualizar(structuredClone(this.inventario())).subscribe({
      next: () => this.guardado.set(true),
      error: () => alert('No se pudo conectar con el servidor. El stock no se ha guardado'),
    });
  }

  /**
   * Carga los datos de un producto en el formulario para modificarlo.
   * @param p Producto que se quiere modificar.
   */
  editar(p: Producto) {
    this.form.setValue({
      id: p.id,
      nombre: p.nombre,
      categoria: p.categoria,
      precio: p.precio,
      stock: p.stock,
      imagen: p.imagen,
      descripcion: p.descripcion,
    });
    this.mensaje.set('');
  }

  /**
   * Limpia el formulario y vuelve al modo "crear producto".
   */
  cancelar() {
    this.form.reset();
  }

  /**
   * Crea o modifica un producto con los datos del formulario.
   * Si el formulario es inválido, marca los errores y no guarda.
   */
  guardarProducto() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const d = this.form.getRawValue();
    const anterior = this.catalogo.buscar(d.id);
    this.catalogo
      .guardar({
        ...anterior, // conserva precioAnterior y descuento al modificar
        ...d,
        id: d.id || Math.max(0, ...this.catalogo.lista().map((p) => p.id)) + 1, // si no se asigna id el sistema genera la id correlativa
        nombre: d.nombre.trim(),
        imagen: d.imagen.trim(),
        descripcion: d.descripcion.trim(),
      })
      .subscribe({
        next: () => {
          this.mensaje.set(
            `Producto ${d.nombre.trim()} ${anterior ? 'modificado' : 'creado'} correctamente`,
          );
          this.form.reset();
        },
        error: () => alert('No se pudo conectar con el servidor. El producto no se guardó'),
      });
  }

  /**
   * Elimina un producto del catálogo, previa confirmación.
   * @param p Producto que se quiere eliminar.
   */
  eliminar(p: Producto) {
    if (!confirm(`¿Eliminar el producto ${p.nombre}?`)) return;
    this.catalogo.eliminar(p.id).subscribe({
      next: () => {
        if (this.c.id.value === p.id) this.form.reset();
        this.mensaje.set(`Producto ${p.nombre} eliminado`);
      },
      error: () => alert('No se pudo conectar con el servidor. El producto no se pudo eliminar'),
    });
  }
}
