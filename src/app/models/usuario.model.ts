export type RolUsuario = 'cliente' | 'admin';

export interface Usuario {
  id: number;
  nombreCompleto: string;
  nombreUsuario: string;
  correo: string;
  clave: string;
  fechaNacimiento: string;
  direccion: string;
  rol: RolUsuario;
}

export interface SesionUsuario {
  id: number;
  nombreCompleto: string;
  nombreUsuario: string;
  correo: string;
  rol: RolUsuario;
}
