import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * @description Valida que la contraseña contenga al menos una letra mayúscula
 * y al menos un número. El largo mínimo y máximo se controla desde el FormGroup
 * usando Validators.minLength y Validators.maxLength.
 *
 * @returns ValidatorFn que retorna null si la contraseña cumple la regla o un
 * objeto con el error claveSegura cuando falta una condición.
 */
export function claveSeguraValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valor = String(control.value || '');

    if (!valor) {
      return null;
    }

    const tieneMayuscula = /[A-Z]/.test(valor);
    const tieneNumero = /\d/.test(valor);

    return tieneMayuscula && tieneNumero
      ? null
      : { claveSegura: { mayuscula: tieneMayuscula, numero: tieneNumero } };
  };
}

/**
 * @description Valida la edad mínima del usuario a partir de la fecha de nacimiento.
 * Esta regla se usa en registro y perfil para impedir registros bajo la edad mínima.
 *
 * @param edadMinima Edad mínima exigida por la actividad. Por defecto usa 13 años.
 * @returns ValidatorFn que retorna null si la edad es válida o el error edadMinima
 * cuando la fecha no cumple la regla.
 */
export function edadMinimaValidator(edadMinima = 13): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const fechaNacimiento = control.value;

    if (!fechaNacimiento) {
      return null;
    }

    const nacimiento = new Date(fechaNacimiento);

    if (Number.isNaN(nacimiento.getTime())) {
      return { fechaInvalida: true };
    }

    const hoy = new Date();
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const diferenciaMes = hoy.getMonth() - nacimiento.getMonth();

    if (diferenciaMes < 0 || (diferenciaMes === 0 && hoy.getDate() < nacimiento.getDate())) {
      edad--;
    }

    return edad >= edadMinima ? null : { edadMinima: { requerida: edadMinima, actual: edad } };
  };
}

/**
 * @description Validador de grupo para comparar dos campos del mismo FormGroup.
 * En Ludoteca Central se utiliza para confirmar que clave y repetirClave coincidan.
 *
 * @param campoPrincipal Nombre del primer control que se comparará.
 * @param campoComparacion Nombre del segundo control que se comparará.
 * @param nombreError Nombre del error que se asignará al FormGroup si no coinciden.
 * @returns ValidatorFn que retorna null si ambos campos coinciden o un objeto de error.
 */
export function camposIgualesValidator(campoPrincipal: string, campoComparacion: string, nombreError = 'camposNoCoinciden'): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valorPrincipal = control.get(campoPrincipal)?.value;
    const valorComparacion = control.get(campoComparacion)?.value;

    if (!valorPrincipal || !valorComparacion) {
      return null;
    }

    return valorPrincipal === valorComparacion ? null : { [nombreError]: true };
  };
}
