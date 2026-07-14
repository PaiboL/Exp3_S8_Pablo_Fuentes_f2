import { Injectable } from '@angular/core';

/**
 * @description Resultado visual de los requisitos de contraseña usados en la pantalla de registro.
 */
export interface ResultadoClave {
  largoMinimo: boolean;
  largoMaximo: boolean;
  mayuscula: boolean;
  numero: boolean;
  especial: boolean;
  valida: boolean;
}

/**
 * @description Servicio de apoyo para centralizar validaciones reutilizables de la aplicación.
 * Permite que formularios, servicios y pruebas unitarias compartan reglas consistentes.
 *
 * @usageNotes
 * Este servicio complementa los validators de Angular. Se utiliza para validar texto,
 * correo, edad mínima, reglas de contraseña y números positivos.
 */
@Injectable({ providedIn: 'root' })
export class ValidacionesService {
  /**
   * @description Verifica que un texto no sea nulo y cumpla un largo mínimo después de quitar espacios.
   * @param valor Texto a validar.
   * @param minimo Cantidad mínima de caracteres requeridos.
   * @returns true si el texto cumple la regla; false en caso contrario.
   */
  validarTexto(valor: string | null | undefined, minimo = 2): boolean {
    return String(valor || '').trim().length >= minimo;
  }

  /**
   * @description Valida que un correo tenga estructura básica de email.
   * @param correo Correo electrónico ingresado por el usuario.
   * @returns true si el formato es válido; false en caso contrario.
   */
  validarCorreo(correo: string | null | undefined): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(correo || '').trim());
  }

  /**
   * @description Calcula la edad a partir de una fecha de nacimiento y valida la edad mínima requerida.
   * @param fechaNacimiento Fecha en formato compatible con input date.
   * @param edadMinima Edad mínima requerida para registrar o modificar perfil.
   * @returns true si la persona cumple la edad mínima; false si no la cumple o la fecha es inválida.
   */
  validarEdadMinima(fechaNacimiento: string | null | undefined, edadMinima = 13): boolean {
    if (!fechaNacimiento) return false;
    const nacimiento = new Date(fechaNacimiento);
    if (Number.isNaN(nacimiento.getTime())) return false;

    const hoy = new Date();
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mes = hoy.getMonth() - nacimiento.getMonth();
    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) edad--;
    return edad >= edadMinima;
  }

  /**
   * @description Evalúa las reglas principales de contraseña de la actividad.
   * @param clave Contraseña ingresada por el usuario.
   * @returns Arreglo de errores. Si el arreglo queda vacío, la contraseña es válida.
   */
  validarClave(clave: string | null | undefined): string[] {
    const valor = String(clave || '');
    const errores: string[] = [];
    if (valor.length < 6) errores.push('Debe tener mínimo 6 caracteres.');
    if (valor.length > 18) errores.push('Debe tener máximo 18 caracteres.');
    if (!/[A-Z]/.test(valor)) errores.push('Debe incluir al menos una letra mayúscula.');
    if (!/[0-9]/.test(valor)) errores.push('Debe incluir al menos un número.');
    return errores;
  }

  /**
   * @description Entrega el estado de cada requisito de contraseña para mostrar una guía visual al usuario.
   * @param clave Contraseña ingresada por el usuario.
   * @returns Objeto con el cumplimiento individual de cada requisito.
   */
  obtenerRequisitosClave(clave: string | null | undefined): ResultadoClave {
    const valor = String(clave || '');
    const largoMinimo = valor.length >= 6;
    const largoMaximo = valor.length <= 18;
    const mayuscula = /[A-Z]/.test(valor);
    const numero = /[0-9]/.test(valor);
    const especial = /[!@#$%^&*(),.?":{}|<>_\-+=]/.test(valor);

    return {
      largoMinimo,
      largoMaximo,
      mayuscula,
      numero,
      especial,
      valida: largoMinimo && largoMaximo && mayuscula && numero
    };
  }

  /**
   * @description Valida que un valor numérico sea positivo. Se usa en formularios administrativos.
   * @param valor Valor numérico o texto convertible a número.
   * @param permiteCero Indica si cero se considera válido.
   * @returns true si el número cumple la regla; false en caso contrario.
   */
  validarNumeroPositivo(valor: number | string, permiteCero = false): boolean {
    const numero = Number(valor);
    if (Number.isNaN(numero)) return false;
    return permiteCero ? numero >= 0 : numero > 0;
  }
}
