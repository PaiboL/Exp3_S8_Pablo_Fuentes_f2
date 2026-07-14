import { Producto } from './producto.model';

export interface CarritoItem {
  producto: Producto;
  cantidad: number;
}

export interface Compra {
  id: number;
  correoUsuario: string;
  fecha: string;
  items: CarritoItem[];
  total: number;
  estado: 'Pagado simulado';
}
