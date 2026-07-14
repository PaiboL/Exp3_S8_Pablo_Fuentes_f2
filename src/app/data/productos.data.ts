/**
 * @description Categorías del catálogo de Ludoteca Central.
 * Semana 7: los productos ya no se importan desde TypeScript; se consumen desde assets/data/productos.json mediante ProductosService y HttpClient.
 */
import { CategoriaProducto } from '../models/producto.model';

export const CATEGORIAS: CategoriaProducto[] = ['Estrategia', 'Familiares', 'Cartas', 'Fiesta'];
