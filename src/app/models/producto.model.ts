export type CategoriaProducto = 'Estrategia' | 'Familiares' | 'Cartas' | 'Fiesta';

export interface Producto {
  id: number;
  nombre: string;
  categoria: CategoriaProducto;
  precio: number;
  descuento: boolean;
  stock: number;
  imagen: string;
  descripcion: string;
  edad: string;
  jugadores: string;
  duracion: string;
}
