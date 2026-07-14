/**
 * @description Usuarios base de demostración para evidenciar roles cliente y administrador.
 */
import { Usuario } from '../models/usuario.model';

export const USUARIOS_BASE: Usuario[] = [
  {
    id: 1,
    nombreCompleto: 'Administrador Ludoteca Central',
    nombreUsuario: 'admin-ludoteca',
    correo: 'admin@ludoteca.cl',
    clave: 'Admin123*',
    fechaNacimiento: '1990-01-01',
    direccion: 'Casa matriz Ludoteca Central',
    rol: 'admin'
  },
  {
    id: 2,
    nombreCompleto: 'Cliente Ludoteca Central',
    nombreUsuario: 'cliente-demo',
    correo: 'cliente@ludoteca.cl',
    clave: 'Cliente123*',
    fechaNacimiento: '1998-05-10',
    direccion: 'Dirección de despacho demo',
    rol: 'cliente'
  }
];
