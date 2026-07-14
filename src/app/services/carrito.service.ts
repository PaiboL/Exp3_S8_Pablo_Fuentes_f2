import { Injectable } from '@angular/core';
import { Compra, CarritoItem } from '../models/compra.model';
import { Producto } from '../models/producto.model';
import { AuthService } from './auth.service';
import { guardarStorage, leerStorage } from './storage.util';

const CLAVE_CARRITOS = 'lc_angular_carritos';
const CLAVE_COMPRAS = 'lc_angular_compras';

type CarritosPorUsuario = Record<string, CarritoItem[]>;

/**
 * @description Servicio de carrito de compras simulado.
 * Administra productos seleccionados, totales e historial de compras por usuario.
 */
@Injectable({ providedIn: 'root' })
export class CarritoService {
  private carritos: CarritosPorUsuario = leerStorage<CarritosPorUsuario>(CLAVE_CARRITOS, {});
  private compras: Compra[] = leerStorage<Compra[]>(CLAVE_COMPRAS, []);

  constructor(private auth: AuthService) {}

  /** @description Obtiene el carrito asociado al usuario autenticado. */
  obtenerCarrito(): CarritoItem[] {
    const correo = this.correoActual();
    return correo ? [...(this.carritos[correo] || [])] : [];
  }

  /** @description Calcula la cantidad total de unidades agregadas al carrito. */
  totalItems(): number {
    return this.obtenerCarrito().reduce((total, item) => total + item.cantidad, 0);
  }

  /** @description Calcula el monto total del carrito actual. */
  totalCompra(): number {
    return this.obtenerCarrito().reduce((total, item) => total + item.producto.precio * item.cantidad, 0);
  }

  /**
   * @description Agrega un producto al carrito del cliente autenticado.
   * @param producto Producto seleccionado desde catálogo o detalle.
   * @returns Resultado de la operación con estado y mensaje para la interfaz.
   */
  agregar(producto: Producto): { ok: boolean; mensaje: string } {
    const correo = this.correoActual();
    if (!correo) return { ok: false, mensaje: 'Debes iniciar sesión como cliente para agregar productos.' };
    if (!this.auth.esCliente) return { ok: false, mensaje: 'Solo el rol cliente puede usar el carrito.' };
    if (producto.stock <= 0) return { ok: false, mensaje: 'Producto sin stock disponible.' };

    const carrito = this.carritos[correo] || [];
    const existente = carrito.find(item => item.producto.id === producto.id);

    if (existente) {
      existente.cantidad = Math.min(existente.cantidad + 1, producto.stock);
    } else {
      carrito.push({ producto, cantidad: 1 });
    }

    this.carritos[correo] = carrito;
    this.persistirCarritos();
    return { ok: true, mensaje: `${producto.nombre} agregado al carrito.` };
  }

  cambiarCantidad(idProducto: number, cantidad: number): void {
    const correo = this.correoActual();
    if (!correo) return;
    const carrito = this.carritos[correo] || [];
    this.carritos[correo] = carrito.map(item =>
      item.producto.id === idProducto
        ? { ...item, cantidad: Math.max(1, Math.min(cantidad, item.producto.stock)) }
        : item
    );
    this.persistirCarritos();
  }

  quitar(idProducto: number): void {
    const correo = this.correoActual();
    if (!correo) return;
    this.carritos[correo] = (this.carritos[correo] || []).filter(item => item.producto.id !== idProducto);
    this.persistirCarritos();
  }

  vaciar(): void {
    const correo = this.correoActual();
    if (!correo) return;
    this.carritos[correo] = [];
    this.persistirCarritos();
  }

  /**
   * @description Simula el pago del carrito y registra la compra en el historial.
   * @returns Resultado de la confirmación simulada.
   */
  confirmarCompra(): { ok: boolean; mensaje: string } {
    const correo = this.correoActual();
    if (!correo) return { ok: false, mensaje: 'No existe sesión activa.' };

    const items = this.obtenerCarrito();
    if (!items.length) return { ok: false, mensaje: 'El carrito está vacío.' };

    const compra: Compra = {
      id: Date.now(),
      correoUsuario: correo,
      fecha: new Date().toISOString(),
      items,
      total: this.totalCompra(),
      estado: 'Pagado simulado'
    };

    this.compras = [compra, ...this.compras];
    guardarStorage(CLAVE_COMPRAS, this.compras);
    this.vaciar();
    return { ok: true, mensaje: 'Pago simulado realizado con éxito. La compra quedó registrada.' };
  }

  obtenerComprasUsuario(): Compra[] {
    const correo = this.correoActual();
    return correo ? this.compras.filter(compra => compra.correoUsuario === correo) : [];
  }

  obtenerTodasLasCompras(): Compra[] {
    return [...this.compras];
  }

  private correoActual(): string | null {
    return this.auth.sesionActual?.correo || null;
  }

  private persistirCarritos(): void {
    guardarStorage(CLAVE_CARRITOS, this.carritos);
  }
}
