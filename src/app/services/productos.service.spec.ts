import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { ProductosService } from './productos.service';
import { Producto } from '../models/producto.model';

const productosMock: Producto[] = [
  {
    id: 1,
    nombre: 'Catan',
    categoria: 'Estrategia',
    precio: 29990,
    descuento: true,
    stock: 8,
    imagen: 'assets/img/catan.jpg',
    descripcion: 'Juego de comercio y estrategia.',
    edad: '10+',
    jugadores: '3 a 4',
    duracion: '60 min'
  }
];

describe('ProductosService - Semana 7 JSON', () => {
  let service: ProductosService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [ProductosService, provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(ProductosService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debe consumir productos desde assets/data/productos.json', () => {
    service.cargarProductosDesdeJson().subscribe(productos => {
      expect(productos.length).toBe(1);
      expect(productos[0].nombre).toBe('Catan');
    });

    const req = httpMock.expectOne('assets/data/productos.json');
    expect(req.request.method).toBe('GET');
    req.flush(productosMock);
  });

  it('debe buscar productos luego de cargar el JSON', () => {
    service.cargarProductosDesdeJson().subscribe(() => {
      const resultados = service.buscar('catan', 'Todos', false);
      expect(resultados.length).toBeGreaterThan(0);
    });

    const req = httpMock.expectOne('assets/data/productos.json');
    req.flush(productosMock);
  });
});
