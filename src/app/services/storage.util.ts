/**
 * @description Utilidades para lectura y escritura segura de localStorage y sessionStorage.
 */
export function leerStorage<T>(clave: string, respaldo: T): T {
  try {
    const valor = localStorage.getItem(clave);
    return valor ? JSON.parse(valor) as T : respaldo;
  } catch {
    return respaldo;
  }
}

export function guardarStorage<T>(clave: string, valor: T): void {
  localStorage.setItem(clave, JSON.stringify(valor));
}

export function leerSession<T>(clave: string): T | null {
  try {
    const valor = sessionStorage.getItem(clave);
    return valor ? JSON.parse(valor) as T : null;
  } catch {
    return null;
  }
}

export function guardarSession<T>(clave: string, valor: T): void {
  sessionStorage.setItem(clave, JSON.stringify(valor));
}
