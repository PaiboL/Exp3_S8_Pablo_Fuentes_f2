import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { USUARIOS_BASE } from '../data/usuarios.data';
import { RolUsuario, SesionUsuario, Usuario } from '../models/usuario.model';
import { ValidacionesService } from './validaciones.service';
import { guardarSession, guardarStorage, leerSession, leerStorage } from './storage.util';

const CLAVE_USUARIOS = 'lc_angular_usuarios';
const CLAVE_SESION = 'lc_angular_sesion';

/**
 * @description Servicio de autenticación FrontEnd.
 * Simula registro, login, recuperación, roles y sesión usando localStorage/sessionStorage.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private usuarios: Usuario[] = leerStorage<Usuario[]>(CLAVE_USUARIOS, this.clonar(USUARIOS_BASE));
  private sesionSubject = new BehaviorSubject<SesionUsuario | null>(leerSession<SesionUsuario>(CLAVE_SESION));
  sesion$ = this.sesionSubject.asObservable();

  constructor(private validaciones: ValidacionesService) {}

  get sesionActual(): SesionUsuario | null {
    return this.sesionSubject.value;
  }

  get logueado(): boolean {
    return this.sesionActual !== null;
  }

  get esAdmin(): boolean {
    return this.sesionActual?.rol === 'admin';
  }

  get esCliente(): boolean {
    return this.sesionActual?.rol === 'cliente';
  }

  obtenerUsuarios(): Usuario[] {
    return [...this.usuarios];
  }

  obtenerUsuarioActualCompleto(): Usuario | undefined {
    return this.usuarios.find(usuario => usuario.correo === this.sesionActual?.correo);
  }

  /**
   * @description Registra un nuevo cliente después de validar datos y duplicados.
   * @param datos Datos del usuario sin id ni rol; el rol cliente se asigna automáticamente.
   * @returns Resultado del registro con mensaje y posibles errores.
   */
  registrar(datos: Omit<Usuario, 'id' | 'rol'>): { ok: boolean; mensaje: string; errores?: string[] } {
    const errores = this.validarDatosRegistro(datos);
    if (errores.length) return { ok: false, mensaje: 'Revisa los datos del formulario.', errores };

    const correo = datos.correo.trim().toLowerCase();
    const nombreUsuario = datos.nombreUsuario.trim().toLowerCase();

    if (this.usuarios.some(usuario => usuario.correo.toLowerCase() === correo)) {
      return { ok: false, mensaje: 'Ya existe un usuario registrado con ese correo.' };
    }

    if (this.usuarios.some(usuario => usuario.nombreUsuario.toLowerCase() === nombreUsuario)) {
      return { ok: false, mensaje: 'Ya existe un usuario con ese nombre de usuario.' };
    }

    const nuevoUsuario: Usuario = {
      ...datos,
      id: Date.now(),
      correo,
      nombreUsuario,
      rol: 'cliente'
    };

    this.usuarios = [...this.usuarios, nuevoUsuario];
    this.persistirUsuarios();
    return { ok: true, mensaje: 'Registro creado correctamente. Ahora puedes iniciar sesión.' };
  }

  /**
   * @description Simula el inicio de sesión validando correo y contraseña contra usuarios locales.
   * @param correo Correo ingresado.
   * @param clave Contraseña ingresada.
   * @returns Resultado del login con mensaje para la interfaz.
   */
  login(correo: string, clave: string): { ok: boolean; mensaje: string } {
    const correoLimpio = correo.trim().toLowerCase();
    const usuario = this.usuarios.find(item => item.correo.toLowerCase() === correoLimpio && item.clave === clave);

    if (!usuario) return { ok: false, mensaje: 'Correo o contraseña incorrectos.' };

    const sesion: SesionUsuario = {
      id: usuario.id,
      nombreCompleto: usuario.nombreCompleto,
      nombreUsuario: usuario.nombreUsuario,
      correo: usuario.correo,
      rol: usuario.rol
    };
    guardarSession(CLAVE_SESION, sesion);
    this.sesionSubject.next(sesion);
    return { ok: true, mensaje: `Bienvenido/a, ${usuario.nombreCompleto}.` };
  }

  /**
   * @description Simula la recuperación de contraseña actualizando la clave de un usuario local.
   * @param correo Correo de la cuenta.
   * @param nuevaClave Nueva contraseña que debe cumplir reglas de seguridad.
   * @returns Resultado de la operación con mensaje y posibles errores.
   */
  recuperar(correo: string, nuevaClave: string): { ok: boolean; mensaje: string; errores?: string[] } {
    const correoLimpio = correo.trim().toLowerCase();
    const errores = this.validaciones.validarClave(nuevaClave);
    if (errores.length) return { ok: false, mensaje: 'La nueva contraseña no cumple las reglas.', errores };

    let encontrado = false;
    this.usuarios = this.usuarios.map(usuario => {
      if (usuario.correo.toLowerCase() === correoLimpio) {
        encontrado = true;
        return { ...usuario, clave: nuevaClave };
      }
      return usuario;
    });

    if (!encontrado) return { ok: false, mensaje: 'No existe una cuenta asociada a ese correo.' };
    this.persistirUsuarios();
    return { ok: true, mensaje: 'Contraseña actualizada correctamente. Ingresa nuevamente.' };
  }

  /**
   * @description Actualiza datos editables del perfil del usuario autenticado.
   * @param datos Campos modificables del usuario.
   * @returns Resultado de actualización.
   */
  actualizarPerfil(datos: Partial<Usuario>): { ok: boolean; mensaje: string } {
    const actual = this.obtenerUsuarioActualCompleto();
    if (!actual) return { ok: false, mensaje: 'No existe una sesión activa.' };

    const actualizado: Usuario = {
      ...actual,
      ...datos,
      correo: actual.correo,
      rol: actual.rol,
      clave: actual.clave
    };

    this.usuarios = this.usuarios.map(usuario => usuario.id === actual.id ? actualizado : usuario);
    this.persistirUsuarios();
    this.sesionSubject.next({
      id: actualizado.id,
      nombreCompleto: actualizado.nombreCompleto,
      nombreUsuario: actualizado.nombreUsuario,
      correo: actualizado.correo,
      rol: actualizado.rol
    });
    guardarSession(CLAVE_SESION, this.sesionActual);
    return { ok: true, mensaje: 'Perfil actualizado correctamente.' };
  }

  cambiarRolUsuario(usuarioId: number, rol: RolUsuario): void {
    this.usuarios = this.usuarios.map(usuario => usuario.id === usuarioId ? { ...usuario, rol } : usuario);
    this.persistirUsuarios();
  }

  eliminarUsuario(usuarioId: number): boolean {
    if (this.sesionActual?.id === usuarioId) return false;
    this.usuarios = this.usuarios.filter(usuario => usuario.id !== usuarioId);
    this.persistirUsuarios();
    return true;
  }

  restaurarUsuarios(): void {
    this.usuarios = this.clonar(USUARIOS_BASE);
    this.persistirUsuarios();
  }

  /**
   * @description Cierra la sesión local y notifica a los componentes suscritos.
   * @returns void
   */
  cerrarSesion(): void {
    sessionStorage.removeItem(CLAVE_SESION);
    this.sesionSubject.next(null);
  }

  private validarDatosRegistro(datos: Omit<Usuario, 'id' | 'rol'>): string[] {
    const errores: string[] = [];
    if (!this.validaciones.validarTexto(datos.nombreCompleto)) errores.push('El nombre completo es obligatorio.');
    if (!this.validaciones.validarTexto(datos.nombreUsuario)) errores.push('El nombre de usuario es obligatorio.');
    if (!this.validaciones.validarCorreo(datos.correo)) errores.push('El correo debe tener un formato válido.');
    if (!this.validaciones.validarEdadMinima(datos.fechaNacimiento, 13)) errores.push('El usuario debe tener al menos 13 años.');
    errores.push(...this.validaciones.validarClave(datos.clave));
    return errores;
  }

  private persistirUsuarios(): void {
    guardarStorage(CLAVE_USUARIOS, this.usuarios);
  }

  private clonar<T>(valor: T): T {
    return JSON.parse(JSON.stringify(valor)) as T;
  }
}
