import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CATEGORIAS } from '../../data/productos.data';
import { Compra } from '../../models/compra.model';
import { CategoriaProducto, Producto } from '../../models/producto.model';
import { RolUsuario, Usuario } from '../../models/usuario.model';
import { AuthService } from '../../services/auth.service';
import { CarritoService } from '../../services/carrito.service';
import { ProductosService } from '../../services/productos.service';

/**
 * @description Panel administrativo de Ludoteca Central.
 * Permite revisar usuarios, compras e inventario, además de crear o modificar productos.
 */
@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, CurrencyPipe],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent implements OnInit {
  productos: Producto[] = [];
  usuarios: Usuario[] = [];
  compras: Compra[] = [];
  categorias = CATEGORIAS;
  mensaje = '';
  tipoMensaje: 'success' | 'danger' | 'info' = 'info';
  enviadoProducto = false;

  productoForm: FormGroup;

  constructor(
    public auth: AuthService,
    private productosService: ProductosService,
    private carritoService: CarritoService,
    private fb: FormBuilder
  ) {
    this.productoForm = this.fb.group({
      id: [0],
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      categoria: ['Estrategia', [Validators.required]],
      precio: [0, [Validators.required, Validators.min(1)]],
      descuento: [false],
      stock: [0, [Validators.required, Validators.min(0)]],
      imagen: ['assets/img/catan.jpg', [Validators.required]],
      descripcion: ['', [Validators.required, Validators.minLength(10)]],
      edad: ['8+', [Validators.required]],
      jugadores: ['2 a 4', [Validators.required]],
      duracion: ['30 min', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.productosService.cargarProductosDesdeJson().subscribe(() => this.refrescar());
  }

  get totalStock(): number { return this.productos.reduce((total, producto) => total + producto.stock, 0); }
  get totalVentas(): number { return this.compras.reduce((total, compra) => total + compra.total, 0); }

  get controlesProducto(): { [key: string]: AbstractControl } {
    return this.productoForm.controls;
  }

  campoProductoInvalido(nombreCampo: string): boolean {
    const control = this.productoForm.get(nombreCampo);
    return !!control && control.invalid && (control.touched || this.enviadoProducto);
  }

  editar(producto: Producto): void {
    this.productoForm.reset({ ...producto });
    this.enviadoProducto = false;
    this.mensaje = `Editando producto: ${producto.nombre}`;
    this.tipoMensaje = 'info';
  }

  guardarProducto(): void {
    this.enviadoProducto = true;

    if (this.productoForm.invalid) {
      this.productoForm.markAllAsTouched();
      this.mensaje = 'Revisa los campos del producto antes de guardar.';
      this.tipoMensaje = 'danger';
      return;
    }

    const datos = this.productoForm.getRawValue() as Producto;
    const producto: Producto = {
      ...datos,
      id: datos.id || Date.now(),
      precio: Number(datos.precio),
      stock: Number(datos.stock),
      categoria: datos.categoria as CategoriaProducto,
      descuento: Boolean(datos.descuento)
    };

    this.productosService.guardarProducto(producto);
    this.mensaje = 'Producto guardado correctamente.';
    this.tipoMensaje = 'success';
    this.limpiarProducto(false);
    this.refrescar();
  }

  limpiarProducto(limpiarMensaje = true): void {
    this.productoForm.reset(this.nuevoProducto());
    this.enviadoProducto = false;
    if (limpiarMensaje) {
      this.mensaje = '';
      this.tipoMensaje = 'info';
    }
  }

  eliminarProducto(id: number): void {
    this.productosService.eliminarProducto(id);
    this.mensaje = 'Producto eliminado correctamente.';
    this.tipoMensaje = 'success';
    this.refrescar();
  }

  restaurarProductos(): void {
    this.productosService.restaurarProductosDesdeJson().subscribe(() => {
      this.mensaje = 'Productos restaurados desde assets/data/productos.json.';
      this.tipoMensaje = 'success';
      this.refrescar();
    });
  }

  cambiarRol(usuario: Usuario, rol: RolUsuario): void {
    this.auth.cambiarRolUsuario(usuario.id, rol);
    this.refrescar();
  }

  eliminarUsuario(usuario: Usuario): void {
    const ok = this.auth.eliminarUsuario(usuario.id);
    this.mensaje = ok ? 'Usuario eliminado correctamente.' : 'No puedes eliminar el usuario de la sesión activa.';
    this.tipoMensaje = ok ? 'success' : 'danger';
    this.refrescar();
  }

  restaurarUsuarios(): void {
    this.auth.restaurarUsuarios();
    this.mensaje = 'Usuarios demo restaurados.';
    this.tipoMensaje = 'success';
    this.refrescar();
  }

  private refrescar(): void {
    this.productos = this.productosService.obtenerProductos();
    this.usuarios = this.auth.obtenerUsuarios();
    this.compras = this.carritoService.obtenerTodasLasCompras();
  }

  private nuevoProducto(): Producto {
    return {
      id: 0,
      nombre: '',
      categoria: 'Estrategia' as CategoriaProducto,
      precio: 0,
      descuento: false,
      stock: 0,
      imagen: 'assets/img/catan.jpg',
      descripcion: '',
      edad: '8+',
      jugadores: '2 a 4',
      duracion: '30 min'
    };
  }
}
