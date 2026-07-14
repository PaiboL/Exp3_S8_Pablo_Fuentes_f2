import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Preventa } from '../../models/semana7.model';
import { PreventasJsonServerService } from '../../services/preventas-json-server.service';

/**
 * @description Página Semana 8 conectada a json-server.
 * Evidencia consumo REST real: GET, POST, PUT y DELETE contra db.json.
 */
@Component({
  selector: 'app-preventas-json-server',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe],
  templateUrl: './preventas-json-server.component.html',
  styleUrl: './preventas-json-server.component.css'
})
export class PreventasJsonServerComponent implements OnInit {
  preventas: Preventa[] = [];
  cargando = true;
  mensajeError = '';
  mensajeExito = '';
  editando = false;
  apiUrl = 'http://localhost:3000/preventas';
  formulario: Preventa = this.crearFormularioVacio();

  constructor(private readonly preventasApi: PreventasJsonServerService) {}

  ngOnInit(): void {
    this.cargarPreventas();
  }

  /** @description GET real: lista preventas desde json-server. */
  cargarPreventas(): void {
    this.cargando = true;
    this.mensajeError = '';
    this.preventasApi.obtenerPreventas().subscribe({
      next: (datos) => {
        this.preventas = datos;
        this.cargando = false;
      },
      error: () => {
        this.mensajeError = 'No se pudo conectar con json-server. Ejecuta: npx json-server --watch db.json --port 3000';
        this.cargando = false;
      }
    });
  }

  /** @description POST o PUT real según modo del formulario. */
  guardarPreventa(): void {
    this.mensajeError = '';
    this.mensajeExito = '';

    const errorValidacion = this.validarFormulario();
    if (errorValidacion) {
      this.mensajeError = errorValidacion;
      return;
    }

    if (this.editando) {
      this.actualizarPreventa();
      return;
    }

    const { id: _id, ...payload } = this.formulario;
    this.preventasApi.crearPreventa(payload).subscribe({
      next: () => {
        this.mensajeExito = 'POST ejecutado: preventa creada correctamente en db.json.';
        this.limpiarFormulario(false);
        this.cargarPreventas();
      },
      error: () => {
        this.mensajeError = 'No se pudo crear la preventa con POST.';
      }
    });
  }

  /** @description Carga una preventa en el formulario para actualizar con PUT. */
  editarPreventa(preventa: Preventa): void {
    this.formulario = { ...preventa };
    this.editando = true;
    this.mensajeError = '';
    this.mensajeExito = `Editando preventa REST: ${preventa.titulo}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /** @description PUT real hacia json-server. */
  actualizarPreventa(): void {
    this.preventasApi.actualizarPreventa(this.formulario.id, this.formulario).subscribe({
      next: () => {
        this.mensajeExito = 'PUT ejecutado: preventa actualizada correctamente en db.json.';
        this.limpiarFormulario(false);
        this.cargarPreventas();
      },
      error: () => {
        this.mensajeError = 'No se pudo actualizar la preventa con PUT.';
      }
    });
  }

  /** @description DELETE real hacia json-server. */
  eliminarPreventa(id: number): void {
    const seleccionada = this.preventas.find(item => item.id === id);
    const confirmar = confirm(`¿Eliminar desde API REST la preventa ${seleccionada?.titulo ?? id}?`);
    if (!confirmar) return;

    this.preventasApi.eliminarPreventa(id).subscribe({
      next: () => {
        this.mensajeExito = 'DELETE ejecutado: preventa eliminada correctamente desde db.json.';
        if (this.formulario.id === id) {
          this.limpiarFormulario(false);
        }
        this.cargarPreventas();
      },
      error: () => {
        this.mensajeError = 'No se pudo eliminar la preventa con DELETE.';
      }
    });
  }

  cancelarEdicion(): void {
    this.limpiarFormulario();
  }

  obtenerRutaImagen(nombreImagen: string): string {
    if (!nombreImagen) return 'assets/img/catan.jpg';
    if (nombreImagen.startsWith('http') || nombreImagen.startsWith('assets/')) return nombreImagen;
    return `assets/img/${nombreImagen}`;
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
