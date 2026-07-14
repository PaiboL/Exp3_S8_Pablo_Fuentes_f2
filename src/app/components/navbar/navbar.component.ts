import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CarritoService } from '../../services/carrito.service';

/**
 * @description Menú principal de Ludoteca Central.
 * Permite navegar por las rutas, mostrar opciones según rol y cerrar sesión.
 */
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  constructor(public auth: AuthService, public carrito: CarritoService, private router: Router) {}

  /**
   * @description Cierra la sesión activa y redirige al login.
   * @returns void
   */
  cerrarSesion(): void {
    this.auth.cerrarSesion();
    this.router.navigate(['/login']);
  }

  /**
   * @description Alterna el modo de contraste visual de la aplicación.
   * @returns void
   */
  cambiarContraste(): void {
    document.body.classList.toggle('modo-contraste');
  }
}
