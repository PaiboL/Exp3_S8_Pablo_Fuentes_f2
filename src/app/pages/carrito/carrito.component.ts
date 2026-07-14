import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CarritoItem } from '../../models/compra.model';
import { CarritoService } from '../../services/carrito.service';

/**
 * @description Página de carrito de compras simulado.
 * Permite revisar productos seleccionados, cantidades y simular el pago sin integrar pasarelas reales.
 */
@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, CurrencyPipe],
  templateUrl: './carrito.component.html',
  styleUrl: './carrito.component.css'
})
export class CarritoComponent {
  mensaje = '';
  tipoMensaje: 'success' | 'danger' | '' = '';

  constructor(public carritoService: CarritoService) {}

  get items(): CarritoItem[] { return this.carritoService.obtenerCarrito(); }
  get total(): number { return this.carritoService.totalCompra(); }

  cambiarCantidad(id: number, cantidad: number): void { this.carritoService.cambiarCantidad(id, Number(cantidad)); }
  quitar(id: number): void { this.carritoService.quitar(id); }

  confirmar(): void {
    const resultado = this.carritoService.confirmarCompra();
    this.mensaje = resultado.mensaje;
    this.tipoMensaje = resultado.ok ? 'success' : 'danger';
  }
}
