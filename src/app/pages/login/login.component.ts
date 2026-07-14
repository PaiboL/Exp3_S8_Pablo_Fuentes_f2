import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

/**
 * @description Página de inicio de sesión.
 * Valida correo y contraseña mediante formulario reactivo y redirige según el rol del usuario.
 */
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm: FormGroup;
  enviado = false;
  mensaje = '';
  tipoMensaje: 'success' | 'danger' | '' = '';

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.loginForm = this.fb.group({
      correo: ['', [Validators.required, Validators.email]],
      clave: ['', [Validators.required]]
    });
  }

  campoInvalido(nombreCampo: string): boolean {
    const control = this.loginForm.get(nombreCampo);
    return !!control && control.invalid && (control.touched || this.enviado);
  }

  ingresar(): void {
    this.enviado = true;
    this.mensaje = '';
    this.tipoMensaje = '';

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      this.mensaje = 'Ingresa un correo válido y la contraseña.';
      this.tipoMensaje = 'danger';
      return;
    }

    const { correo, clave } = this.loginForm.getRawValue() as { correo: string; clave: string };
    const resultado = this.auth.login(correo, clave);
    this.mensaje = resultado.mensaje;
    this.tipoMensaje = resultado.ok ? 'success' : 'danger';
    if (resultado.ok) {
      this.router.navigate([this.auth.esAdmin ? '/admin' : '/catalogo']);
    }
  }

  usarCliente(): void {
    this.loginForm.patchValue({ correo: 'cliente@ludoteca.cl', clave: 'Cliente123*' });
    this.mensaje = '';
    this.tipoMensaje = '';
  }

  usarAdmin(): void {
    this.loginForm.patchValue({ correo: 'admin@ludoteca.cl', clave: 'Admin123*' });
    this.mensaje = '';
    this.tipoMensaje = '';
  }

  limpiar(): void {
    this.loginForm.reset({ correo: '', clave: '' });
    this.enviado = false;
    this.mensaje = '';
    this.tipoMensaje = '';
  }
}
