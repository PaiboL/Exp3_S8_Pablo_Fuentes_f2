import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { VentaMensual } from '../models/semana7.model';

/**
 * @description Servicio encargado de consumir estadísticas mensuales desde un archivo JSON local.
 */
@Injectable({ providedIn: 'root' })
export class EstadisticasService {
  private readonly urlVentas = 'assets/data/ventas-mensuales.json';

  constructor(private readonly http: HttpClient) {}

  /** @returns Observable con las ventas mensuales consumidas desde JSON. */
  obtenerVentasMensuales(): Observable<VentaMensual[]> {
    return this.http.get<VentaMensual[]>(this.urlVentas);
  }
}
