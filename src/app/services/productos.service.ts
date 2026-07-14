import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, map, of, tap } from 'rxjs';
import { CategoriaProducto, Producto } from '../models/producto.model';
import { guardarStorage, leerStorage } from './storage.util';

const CLAVE_PRODUCTOS = 'lc_angular_productos';

/**
 * @description Servicio de productos.
 * Semana 7: consume el catálogo desde el archivo JSON local assets/data/productos.json
 * mediante HttpClient. Luego mantiene una copia en localStorage para permitir edición
 * simulada desde el panel administrador.
 */
@Injectable({ providedIn: 'root' })
export class ProductosService {
  /** Ruta pública del JSON local creado para Semana 7. */
  private readonly urlProductos = 'assets/data/productos.json';

  /** Copia de trabajo utilizada por catálogo, detalle, categorías y administración. */
  private productos: Producto[] = leerStorage<Producto[]>(CLAVE_PRODUCTOS, []);

  constructor(private readonly http: HttpClient) {}

  /**
   * @description Consume el archivo JSON local de productos mediante HttpClient.
   * @returns Observable con la lista de productos consumidos desde JSON o desde localStorage si ya existen cambios guardados.
   */
  cargarProductosDesdeJson(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.urlProductos).pipe(
      map((productosJson) => {
        const productosGuardados = leerStorage<Producto[]>(CLAVE_PRODUCTOS, []);
        return productosGuardados.length > 0 ? productosGuardados : this.clonar(productosJson);
      }),
      tap((productos) => {
        this.productos = productos;
        this.persistir();
      }),
      catchError(() => of(this.obtenerProductos()))
    );
  }

  /** @description Retorna la copia actual de productos ya cargada desde JSON/localStorage. */
  obtenerProductos(): Producto[] {
    return [...this.productos];
  }

  /**
   * @description Busca un producto por su identificador dentro de la copia consumida desde JSON.
   * @param id Identificador numérico del producto.
   * @returns Producto encontrado o undefined si no existe.
   */
  obtenerPorId(id: number): Producto | undefined {
    return this.productos.find(producto => producto.id === id);
  }

  /** @description Retorna productos de una categoría específica. */
  obtenerPorCategoria(categoria: CategoriaProducto): Producto[] {
    return this.productos.filter(producto => producto.categoria === categoria);
  }

  /**
   * @description Filtra productos por texto, categoría y disponibilidad de stock.
   * @param texto Texto ingresado por el usuario en el buscador.
   * @param categoria Categoría seleccionada o Todos.
   * @param soloDisponibles Indica si se deben mostrar solo productos con stock.
   * @returns Lista filtrada de productos.
   */
  buscar(texto: string, categoria: string, soloDisponibles: boolean): Producto[] {
    const termino = texto.trim().toLowerCase();
    return this.productos.filter(producto => {
      const coincideTexto = !termino ||
        producto.nombre.toLowerCase().includes(termino) ||
        producto.descripcion.toLowerCase().includes(termino) ||
        producto.categoria.toLowerCase().includes(termino);
      const coincideCategoria = categoria === 'Todos' || producto.categoria === categoria;
      const coincideStock = !soloDisponibles || producto.stock > 0;
      return coincideTexto && coincideCategoria && coincideStock;
    });
  }

  /**
   * @description Crea o actualiza un producto del inventario simulado.
   * @param producto Producto que se debe persistir en localStorage.
   */
  guardarProducto(producto: Producto): void {
    const existe = this.productos.some(item => item.id === producto.id);
    this.productos = existe
      ? this.productos.map(item => item.id === producto.id ? producto : item)
      : [...this.productos, producto];
    this.persistir();
  }

  /** @description Elimina un producto del inventario simulado. */
  eliminarProducto(id: number): void {
    this.productos = this.productos.filter(producto => producto.id !== id);
    this.persistir();
  }

  /**
   * @description Restaura el catálogo consumiendo nuevamente el archivo JSON local.
   * @returns Observable con la lista restaurada desde assets/data/productos.json.
   */
  restaurarProductosDesdeJson(): Observable<Producto[]> {
    localStorage.removeItem(CLAVE_PRODUCTOS);
    return this.http.get<Producto[]>(this.urlProductos).pipe(
      tap((productosJson) => {
        this.productos = this.clonar(productosJson);
        this.persistir();
      })
    );
  }

  private persistir(): void {
    guardarStorage(CLAVE_PRODUCTOS, this.productos);
  }

  private clonar<T>(valor: T): T {
    return JSON.parse(JSON.stringify(valor)) as T;
  }
}
