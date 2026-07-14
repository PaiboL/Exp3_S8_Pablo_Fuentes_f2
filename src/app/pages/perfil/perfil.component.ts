import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Usuario } from '../../models/usuario.model';
import { AuthService } from '../../services/auth.service';
import { edadMinimaValidator } from '../../validators/formulario.validators';

/**
 * @description Página de modificación de perfil.
 * Permite actualizar datos del usuario autenticado usando formularios reactivos.
 */
@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.css'
})
export class PerfilComponent implements OnInit {
  usuario?: Usuario;
  perfilForm: FormGroup;
  enviado = false;
  mensaje = '';
  tipoMensaje: 'success' | 'danger' | '' = '';

  constructor(public auth: AuthService, private fb: FormBuilder) {
    this.perfilForm = this.fb.group({
      nombreCompleto: ['', [Validators.required, Validators.minLength(4)]],
      nombreUsuario: ['', [Validators.required, Validators.minLength(4)]],
      correo: [{ value: '', disabled: true }],
      rol: [{ value: '', disabled: true }],
      fechaNacimiento: ['', [Validators.required, edadMinimaValidator(13)]],
      direccion: ['']
    });
  }

  ngOnInit(): void {
    const actual = this.auth.obtenerUsuarioActualCompleto();
    this.usuario = actual ? { ...actual } : undefined;

    if (this.usuario) {
      this.perfilForm.patchValue({
        nombreCompleto: this.usuario.nombreCompleto,
        nombreUsuario: this.usuario.nombreUsuario,
        correo: this.usuario.correo,
        rol: this.usuario.rol,
        fechaNacimiento: this.usuario.fechaNacimiento,
        direccion: this.usuario.direccion
      });
    }
  }

  get controles(): { [key: string]: AbstractControl } {
    return this.perfilForm.controls;
  }

  campoInvalido(nombreCampo: string): boolean {
    const control = this.perfilForm.get(nombreCampo);
    return !!control && control.invalid && (control.touched || this.enviado);
  }

  guardar(): void {
    this.enviado = true;
    this.mensaje = '';
    this.tipoMensaje = '';

    if (this.perfilForm.invalid) {
      this.perfilForm.markAllAsTouched();
      this.mensaje = 'Revisa los datos del perfil antes de guardar.';
      this.tipoMensaje = 'danger';
      return;
    }

    const datos = this.perfilForm.getRawValue() as Pick<Usuario, 'nombreCompleto' | 'nombreUsuario' | 'direccion' | 'fechaNacimiento'> & { correo: string; rol: string };
    const resultado = this.auth.actualizarPerfil({
      nombreCompleto: datos.nombreCompleto.trim(),
      nombreUsuario: datos.nombreUsuario.trim(),
      direccion: datos.direccion.trim(),
      fechaNacimiento: datos.fechaNacimiento
    });
    this.mensaje = resultado.mensaje;
    this.tipoMensaje = resultado.ok ? 'success' : 'danger';
  }

  limpiar(): void {
    if (!this.usuario) return;
    this.perfilForm.reset({
      nombreCompleto: this.usuario.nombreCompleto,
      nombreUsuario: this.usuario.nombreUsuario,
      correo: this.usuario.correo,
      rol: this.usuario.rol,
      fechaNacimiento: this.usuario.fechaNacimiento,
      direccion: this.usuario.direccion
    });
    this.enviado = false;
    this.mensaje = '';
    this.tipoMensaje = '';
  }
}
