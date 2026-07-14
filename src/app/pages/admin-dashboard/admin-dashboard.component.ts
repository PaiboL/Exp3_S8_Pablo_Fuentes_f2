import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VentaMensual } from '../../models/semana7.model';
import { EstadisticasService } from '../../services/estadisticas.service';

/**
 * @description Dashboard administrativo que demuestra consumo de JSON local desde assets/data.
 */
@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {
  ventasMensuales: VentaMensual[] = [];
  cargando = true;
  mensajeError = '';

  constructor(private readonly estadisticasService: EstadisticasService) {}

  ngOnInit(): void {
    this.cargarVentasMensuales();
  }

  /** @description Solicita el JSON local al servicio y lo guarda en el componente. */
  cargarVentasMensuales(): void {
    this.estadisticasService.obtenerVentasMensuales().subscribe({
      next: (datos) => {
        this.ventasMensuales = datos;
        this.cargando = false;
      },
      error: () => {
        this.mensajeError = 'No se pudieron cargar las ventas mensuales desde JSON.';
        this.cargando = false;
      }
    });
  }

  get totalVentas(): number { return this.ventasMensuales.reduce((total, item) => total + item.ventas, 0); }
  get totalIngresos(): number { return this.ventasMensuales.reduce((total, item) => total + item.ingresos, 0); }
  get totalClientesNuevos(): number { return this.ventasMensuales.reduce((total, item) => total + item.clientesNuevos, 0); }
}
