import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Producto } from '../../models/producto.model';

/**
 * @description Tarjeta reutilizable para mostrar productos de la ludoteca.
 * Usa @Input para recibir el producto y @Output para informar al componente padre
 * cuando el usuario desea agregarlo al carrito.
 */
@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})
export class ProductCardComponent {
  /** Producto mostrado en la tarjeta. */
  @Input({ required: true }) producto!: Producto;

  /** Evento emitido cuando el usuario presiona agregar al carrito. */
  @Output() agregar = new EventEmitter<Producto>();

  /**
   * @description Emite al componente padre el producto seleccionado para agregarlo al carrito.
   * @returns void
   */
  agregarAlCarrito(): void {
    this.agregar.emit(this.producto);
  }
}
