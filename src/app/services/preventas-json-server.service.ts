import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Preventa } from '../models/semana7.model';

/**
 * @description Servicio Semana 8 para consumir una API REST local levantada con json-server.
 * Usa el endpoint http://localhost:3000/preventas y evidencia GET, POST, PUT y DELETE reales.
 */
@Injectable({ providedIn: 'root' })
export class PreventasJsonServerService {
  /** Endpoint REST local generado desde db.json mediante json-server. */
  private readonly apiUrl = 'http://localhost:3000/preventas';

  constructor(private readonly http: HttpClient) {}

  /** @description GET: obtiene todas las preventas desde la API REST local. */
  obtenerPreventas(): Observable<Preventa[]> {
    return this.http.get<Preventa[]>(this.apiUrl);
  }

  /** @description GET por id: obtiene una preventa específica desde la API REST local. */
  obtenerPreventaPorId(id: number): Observable<Preventa> {
    return this.http.get<Preventa>(`${this.apiUrl}/${id}`);
  }

  /** @description POST: crea una nueva preventa en db.json mediante json-server. */
  crearPreventa(preventa: Omit<Preventa, 'id'>): Observable<Preventa> {
    return this.http.post<Preventa>(this.apiUrl, preventa);
  }

  /** @description PUT: actualiza una preventa existente en db.json mediante json-server. */
  actualizarPreventa(id: number, preventa: Preventa): Observable<Preventa> {
    return this.http.put<Preventa>(`${this.apiUrl}/${id}`, preventa);
  }

  /** @description DELETE: elimina una preventa desde db.json mediante json-server. */
  eliminarPreventa(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
