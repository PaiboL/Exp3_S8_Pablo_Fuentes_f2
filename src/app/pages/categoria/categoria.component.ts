import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { CategoriaProducto, Producto } from '../../models/producto.model';
import { AuthService } from '../../services/auth.service';
import { CarritoService } from '../../services/carrito.service';
import { ProductosService } from '../../services/productos.service';

/**
 * @description Página dinámica por categoría.
 * Semana 7: asegura carga de productos desde JSON antes de filtrar por categoría.
 */
@Component({
  selector: 'app-categoria',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './categoria.component.html',
  styleUrl: './categoria.component.css'
})
export class CategoriaComponent implements OnInit {
  categoria: CategoriaProducto = 'Estrategia';
  productos: Producto[] = [];
  mensaje = '';
  cargando = true;

  constructor(
    private route: ActivatedRoute,
    private productosService: ProductosService,
    private carrito: CarritoService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.data.subscribe(data => {
      this.categoria = data['categoria'] as CategoriaProducto;
      this.productosService.cargarProductosDesdeJson().subscribe(() => {
        this.productos = this.productosService.obtenerPorCategoria(this.categoria);
        this.cargando = false;
      });
    });
  }

  get imagenHero(): string {
    const nombre = this.categoria.toLowerCase();
    return `url('assets/img/${nombre}.jpg')`;
  }

  agregar(producto: Producto): void {
    if (!this.auth.logueado) {
      this.router.navigate(['/login']);
      return;
    }
    const resultado = this.carrito.agregar(producto);
    this.mensaje = resultado.mensaje;
  }
}
