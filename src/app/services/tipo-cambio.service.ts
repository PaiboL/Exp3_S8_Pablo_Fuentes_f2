import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IndicadorEconomico } from '../models/semana7.model';

/**
 * @description Servicio que consume una API real externa para obtener el dólar observado.
 */
@Injectable({ providedIn: 'root' })
export class TipoCambioService {
  private readonly urlDolar = 'https://mindicador.cl/api/dolar';

  constructor(private readonly http: HttpClient) {}

  /** @returns Observable con la respuesta JSON de la API mindicador.cl. */
  obtenerDolar(): Observable<IndicadorEconomico> {
    return this.http.get<IndicadorEconomico>(this.urlDolar);
  }
}
