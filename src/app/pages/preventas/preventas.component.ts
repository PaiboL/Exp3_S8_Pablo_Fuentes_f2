import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Preventa } from '../../models/semana7.model';
import { PreventasService } from '../../services/preventas.service';

/**
 * @description Página pública Semana 8.
 * Realiza un GET inicial desde GitHub Pages y permite CRUD simulado con localStorage.
 */
@Component({
  selector: 'app-preventas',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe],
  templateUrl: './preventas.component.html',
  styleUrl: './preventas.component.css'
})
export class PreventasComponent implements OnInit {
  /** Lista que se muestra en tarjetas. Puede venir desde GitHub Pages o localStorage. */
  preventas: Preventa[] = [];

  /** Estado de carga para controlar mensajes visuales. */
  cargando = true;

  /** Mensaje de error visible para el usuario. */
  mensajeError = '';

  /** Mensaje de éxito visible para el usuario. */
  mensajeExito = '';

  /** Indica si el formulario está creando o editando. */
  editando = false;

  /** Clave para persistir el CRUD simulado en el navegador. */
  private readonly storageKey = 'ludoteca_preventas_crud_simulado_semana8';

  /** Modelo de formulario para crear o editar una preventa. */
  formulario: Preventa = this.crearFormularioVacio();

  constructor(private readonly preventasService: PreventasService) {}

  ngOnInit(): void {
    this.cargarPreventas();
  }

  /**
   * @description Carga primero desde localStorage y, si no existen datos locales,
   * hace GET real desde GitHub Pages mediante PreventasService.
   */
  cargarPreventas(): void {
    this.cargando = true;
    this.mensajeError = '';
    this.mensajeExito = '';

    const datosLocales = localStorage.getItem(this.storageKey);
    if (datosLocales) {
      try {
        this.preventas = JSON.parse(datosLocales) as Preventa[];
        this.cargando = false;
        return;
      } catch {
        localStorage.removeItem(this.storageKey);
      }
    }

    this.cargarDesdeGitHubPages();
  }

  /** @description GET real inicial desde GitHub Pages o respaldo local, y guarda copia en localStorage. */
  cargarDesdeGitHubPages(): void {
    this.preventasService.obtenerPreventas().subscribe({
      next: (datos) => {
        this.preventas = datos;
        this.guardarEnLocalStorage();
        this.cargando = false;
      },
      error: () => {
        this.mensajeError = 'No se pudieron cargar las preventas desde JSON/API externa.';
        this.cargando = false;
      }
    });
  }

  /** @description Crea o actualiza una preventa en el arreglo local y persiste en localStorage. */
  guardarPreventa(): void {
    this.mensajeError = '';
    this.mensajeExito = '';

    const errorValidacion = this.validarFormulario();
    if (errorValidacion) {
      this.mensajeError = errorValidacion;
      return;
    }

    if (this.editando) {
      const indice = this.preventas.findIndex(item => item.id === this.formulario.id);
      if (indice === -1) {
        this.mensajeError = 'No se encontró la preventa seleccionada para actualizar.';
        return;
      }
      this.preventas[indice] = { ...this.formulario };
      this.mensajeExito = 'Preventa actualizada correctamente en localStorage. Operación PUT simulada.';
    } else {
      const nuevaPreventa: Preventa = {
        ...this.formulario,
        id: this.generarNuevoId()
      };
      this.preventas = [...this.preventas, nuevaPreventa];
      this.mensajeExito = 'Preventa creada correctamente en localStorage. Operación POST simulada.';
    }

    this.guardarEnLocalStorage();
    this.limpiarFormulario(false);
  }

  /** @description Carga una preventa en el formulario para editarla. */
  editarPreventa(preventa: Preventa): void {
    this.formulario = { ...preventa };
    this.editando = true;
    this.mensajeError = '';
    this.mensajeExito = `Editando preventa: ${preventa.titulo}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /** @description Elimina una preventa del arreglo local y actualiza localStorage. */
  eliminarPreventa(id: number): void {
    const seleccionada = this.preventas.find(item => item.id === id);
    const confirmar = confirm(`¿Eliminar la preventa ${seleccionada?.titulo ?? id}?`);
    if (!confirmar) return;

    this.preventas = this.preventas.filter(item => item.id !== id);
    this.guardarEnLocalStorage();
    if (this.formulario.id === id) {
      this.limpiarFormulario(false);
    }
    this.mensajeError = '';
    this.mensajeExito = 'Preventa eliminada correctamente desde localStorage. Operación DELETE simulada.';
  }

  /** @description Restaura la copia local con el JSON original desde GitHub Pages. */
  restaurarDatosOriginales(): void {
    const confirmar = confirm('¿Restaurar los datos originales desde GitHub Pages? Se perderán los cambios locales.');
    if (!confirmar) return;

    localStorage.removeItem(this.storageKey);
    this.preventas = [];
    this.limpiarFormulario(false);
    this.cargando = true;
    this.cargarDesdeGitHubPages();
    this.mensajeExito = 'Datos restaurados desde GitHub Pages.';
  }

  /** @description Cancela una edición y vuelve al modo creación. */
  cancelarEdicion(): void {
    this.limpiarFormulario();
  }

  /** @description Construye la ruta de imagen desde assets/img o respeta URL completa. */
  obtenerRutaImagen(nombreImagen: string): string {
    if (!nombreImagen) return 'assets/img/catan.jpg';
    if (nombreImagen.startsWith('http') || nombreImagen.startsWith('assets/')) return nombreImagen;
    return `assets/img/${nombreImagen}`;
  }

  private guardarEnLocalStorage(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.preventas));
  }

  private generarNuevoId(): number {
    const ids = this.preventas.map(item => Number(item.id) || 0);
    return ids.length ? Math.max(...ids) + 1 : 1;
  }

  private validarFormulario(): string {
    if (!this.formulario.titulo.trim()) return 'El título es obligatorio.';
    if (!this.formulario.categoria.trim()) return 'La categoría es obligatoria.';
    if (Number(this.formulario.precio) <= 0) return 'El precio debe ser mayor a cero.';
    if (!this.formulario.fechaLanzamiento.trim()) return 'La fecha de lanzamiento es obligatoria.';
    if (!this.formulario.estado.trim()) return 'El estado es obligatorio.';
    if (!this.formulario.imagen.trim()) return 'La imagen es obligatoria.';
    if (!this.formulario.descripcion.trim()) return 'La descripción es obligatoria.';
    this.formulario.precio = Number(this.formulario.precio);
    return '';
  }

  private limpiarFormulario(limpiarMensajes = true): void {
    this.formulario = this.crearFormularioVacio();
    this.editando = false;
    if (limpiarMensajes) {
      this.mensajeError = '';
      this.mensajeExito = '';
    }
  }

  private crearFormularioVacio(): Preventa {
    return {
      id: 0,
      titulo: '',
      categoria: 'Estrategia',
      precio: 0,
      fechaLanzamiento: '',
      estado: 'Preventa',
      imagen: 'catan.jpg',
      descripcion: ''
    };
  }
}
