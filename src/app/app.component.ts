import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';

/**
 * @description Componente raíz de Ludoteca Central Angular.
 * Integra el menú, el contenedor de rutas y el pie de página de la aplicación.
 *
 * @usageNotes
 * Este componente permite evidenciar la navegación general solicitada en Semana 6
 * mediante router-outlet y componentes reutilizables.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent, RouterOutlet, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  /** Nombre público de la aplicación. */
  title = 'Ludoteca Central Angular';
}
