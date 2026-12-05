/** Datos de productos */
export interface Producto {
  /**
   * id del producto
   */
  id: number;
  /** Nombre del producto */
  nombre: string;
  /** Categoria del producto */
  categoria: string;
  /** precio unitario del producto */
  precio: number;
  /** precio antes del descuento aplicado al producto */
  precioAnterior?: number;
  /** Porcentaje de descuento */
  descuento?: number;
  /** Valor que almacena la ruta de la imagen */
  imagen: string;
  /** descripcion del producto */
  descripcion: string;
  /** Cantidad de stock del producto */
  stock: number;
}
