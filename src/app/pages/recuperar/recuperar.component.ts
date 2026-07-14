import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { camposIgualesValidator, claveSeguraValidator } from '../../validators/formulario.validators';

/**
 * @description Página para recuperación simulada de contraseña.
 * Permite actualizar la clave usando validaciones reactivas del FrontEnd.
 */
@Component({
  selector: 'app-recuperar',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './recuperar.component.html',
  styleUrl: './recuperar.component.css'
})
export class RecuperarComponent {
  recuperarForm: FormGroup;
  enviado = false;
  mensaje = '';
  errores: string[] = [];
  tipoMensaje: 'success' | 'danger' | '' = '';

  constructor(private fb: FormBuilder, private auth: AuthService) {
    this.recuperarForm = this.fb.group(
      {
        correo: ['', [Validators.required, Validators.email]],
        nuevaClave: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(18), claveSeguraValidator()]],
        repetirClave: ['', [Validators.required]]
      },
      { validators: [camposIgualesValidator('nuevaClave', 'repetirClave', 'clavesNoCoinciden')] }
    );
  }

  get controles(): { [key: string]: AbstractControl } {
    return this.recuperarForm.controls;
  }

  campoInvalido(nombreCampo: string): boolean {
    const control = this.recuperarForm.get(nombreCampo);
    return !!control && control.invalid && (control.touched || this.enviado);
  }

  recuperar(): void {
    this.enviado = true;
    this.mensaje = '';
    this.errores = [];

    if (this.recuperarForm.invalid) {
      this.recuperarForm.markAllAsTouched();
      this.mensaje = 'Revisa los datos antes de actualizar la contraseña.';
      this.tipoMensaje = 'danger';
      return;
    }

    const { correo, nuevaClave } = this.recuperarForm.getRawValue() as { correo: string; nuevaClave: string; repetirClave: string };
    const resultado = this.auth.recuperar(correo, nuevaClave);
    this.mensaje = resultado.mensaje;
    this.errores = resultado.errores || [];
    this.tipoMensaje = resultado.ok ? 'success' : 'danger';

    if (resultado.ok) {
      this.limpiar(false);
    }
  }

  limpiar(limpiarMensaje = true): void {
    this.recuperarForm.reset({ correo: '', nuevaClave: '', repetirClave: '' });
    this.enviado = false;
    if (limpiarMensaje) {
      this.mensaje = '';
      this.errores = [];
      this.tipoMensaje = '';
    }
  }
}
