import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { Compra } from '../../models/compra.model';
import { CarritoService } from '../../services/carrito.service';

/**
 * @description Página de historial de compras del cliente autenticado.
 */
@Component({
  selector: 'app-compras',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DatePipe],
  templateUrl: './compras.component.html',
  styleUrl: './compras.component.css'
})
export class ComprasComponent {
  constructor(private carrito: CarritoService) {}
  get compras(): Compra[] { return this.carrito.obtenerComprasUsuario(); }
}
