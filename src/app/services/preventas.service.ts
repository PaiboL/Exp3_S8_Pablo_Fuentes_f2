import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, of } from 'rxjs';
import { Preventa } from '../models/semana7.model';

/**
 * @description Servicio encargado de consumir preventas desde una URL JSON externa.
 * Incluye respaldo local para que la pantalla siga funcionando si la URL externa no responde.
 */
@Injectable({ providedIn: 'root' })
export class PreventasService {
  /** URL externa publicada como JSON/API simple. Reemplazable por GitHub Pages propio del estudiante. */
  private readonly urlPreventasExterna = 'https://profesorfrancescotossi.github.io/duocplay-json-api/preventas.json';
  private readonly urlPreventasLocal = 'assets/data/preventas.json';

  constructor(private readonly http: HttpClient) {}

  /** @returns Observable con preventas consumidas desde URL externa o JSON local de respaldo. */
  obtenerPreventas(): Observable<Preventa[]> {
    return this.http.get<Preventa[]>(this.urlPreventasExterna).pipe(
      catchError(() => this.http.get<Preventa[]>(this.urlPreventasLocal)),
      catchError(() => of([]))
    );
  }
}
