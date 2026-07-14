import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { CATEGORIAS } from '../../data/productos.data';
import { Producto } from '../../models/producto.model';
import { AuthService } from '../../services/auth.service';
import { CarritoService } from '../../services/carrito.service';
import { ProductosService } from '../../services/productos.service';

/**
 * @description Página de catálogo general.
 * Semana 7: carga los productos desde assets/data/productos.json mediante ProductosService, HttpClient, Observable y subscribe.
 */
@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCardComponent],
  templateUrl: './catalogo.component.html',
  styleUrl: './catalogo.component.css'
})
export class CatalogoComponent implements OnInit {
  categorias = ['Todos', ...CATEGORIAS];
  busqueda = '';
  categoriaSeleccionada = 'Todos';
  soloDisponibles = false;
  mensaje = '';
  tipoMensaje: 'success' | 'warning' | 'danger' | '' = '';
  cargandoProductos = true;
  errorProductos = '';

  constructor(
    private productosService: ProductosService,
    private carrito: CarritoService,
    private auth: AuthService,
    private router: Router
  ) {}

  /** @description Al cargar la página, solicita el JSON de productos al servicio. */
  ngOnInit(): void {
    this.productosService.cargarProductosDesdeJson().subscribe({
      next: () => {
        this.cargandoProductos = false;
      },
      error: () => {
        this.errorProductos = 'No se pudieron cargar los productos desde el archivo JSON.';
        this.cargandoProductos = false;
      }
    });
  }

  get productosFiltrados(): Producto[] {
    return this.productosService.buscar(this.busqueda, this.categoriaSeleccionada, this.soloDisponibles);
  }

  limpiarFiltros(): void {
    this.busqueda = '';
    this.categoriaSeleccionada = 'Todos';
    this.soloDisponibles = false;
  }

  agregar(producto: Producto): void {
    if (!this.auth.logueado) {
      this.router.navigate(['/login']);
      return;
    }
    const resultado = this.carrito.agregar(producto);
    this.mensaje = resultado.mensaje;
    this.tipoMensaje = resultado.ok ? 'success' : 'warning';
  }
}
