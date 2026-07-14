import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CATEGORIAS } from '../../data/productos.data';
import { CategoriaProducto } from '../../models/producto.model';
import { AuthService } from '../../services/auth.service';

interface CategoriaHome {
  nombre: CategoriaProducto;
  ruta: string;
  imagen: string;
  texto: string;
}

/**
 * @description Página de inicio de Ludoteca Central.
 * Presenta la temática, categorías principales y accesos a la navegación de la aplicación.
 */
@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent {
  categorias: CategoriaHome[] = CATEGORIAS.map(nombre => ({
    nombre,
    ruta: '/' + nombre.toLowerCase(),
    imagen: `assets/img/${nombre.toLowerCase() === 'familiares' ? 'familiares' : nombre.toLowerCase()}.jpg`,
    texto: this.descripcionCategoria(nombre)
  }));

  constructor(public auth: AuthService) {}

  private descripcionCategoria(categoria: CategoriaProducto): string {
    const textos: Record<CategoriaProducto, string> = {
      Estrategia: 'Juegos para planificar, negociar y tomar decisiones.',
      Familiares: 'Opciones simples y entretenidas para compartir en casa.',
      Cartas: 'Partidas rápidas, dinámicas y fáciles de transportar.',
      Fiesta: 'Juegos grupales para reuniones, risas y equipos.'
    };
    return textos[categoria];
  }
}
