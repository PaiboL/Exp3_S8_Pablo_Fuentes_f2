/**
 * @description Representa una fila de estadísticas mensuales consumidas desde un JSON local.
 */
export interface VentaMensual {
  mes: string;
  ventas: number;
  ingresos: number;
  productoMasVendido: string;
  clientesNuevos: number;
}

/**
 * @description Representa un juego en preventa consumido desde JSON, GitHub Pages o API REST local.
 * Semana 8 utiliza esta misma interfaz para el CRUD REST con json-server.
 */
export interface Preventa {
  id: number;
  titulo: string;
  categoria: string;
  precio: number;
  fechaLanzamiento: string;
  estado: string;
  imagen: string;
  descripcion: string;
}

/**
 * @description Valor individual de una serie entregada por una API de indicadores.
 */
export interface SerieIndicador {
  fecha: string;
  valor: number;
}

/**
 * @description Respuesta principal de la API usada para mostrar el dólar observado.
 */
export interface IndicadorEconomico {
  version: string;
  autor: string;
  codigo: string;
  nombre: string;
  unidad_medida: string;
  serie: SerieIndicador[];
}
