import { Routes } from '@angular/router';
import { InicioComponent } from './pages/inicio/inicio.component';
import { CatalogoComponent } from './pages/catalogo/catalogo.component';
import { CategoriaComponent } from './pages/categoria/categoria.component';
import { DetalleProductoComponent } from './pages/detalle-producto/detalle-producto.component';
import { LoginComponent } from './pages/login/login.component';
import { RegistroComponent } from './pages/registro/registro.component';
import { RecuperarComponent } from './pages/recuperar/recuperar.component';
import { PerfilComponent } from './pages/perfil/perfil.component';
import { CarritoComponent } from './pages/carrito/carrito.component';
import { ComprasComponent } from './pages/compras/compras.component';
import { AdminComponent } from './pages/admin/admin.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';
import { PreventasComponent } from './pages/preventas/preventas.component';
import { PreventasJsonServerComponent } from './pages/preventas-json-server/preventas-json-server.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: InicioComponent, title: 'Ludoteca Central - Inicio' },
  { path: 'catalogo', component: CatalogoComponent, title: 'Ludoteca Central - Catálogo JSON' },
  { path: 'preventas', component: PreventasComponent, title: 'Ludoteca Central - Preventas GitHub + localStorage' },
  { path: 'preventas-json-server', component: PreventasJsonServerComponent, canActivate: [authGuard], data: { rol: 'admin' }, title: 'Ludoteca Central - CRUD REST json-server' },
  { path: 'producto/:id', component: DetalleProductoComponent, title: 'Ludoteca Central - Detalle' },
  { path: 'estrategia', component: CategoriaComponent, data: { categoria: 'Estrategia' }, title: 'Juegos de estrategia' },
  { path: 'familiares', component: CategoriaComponent, data: { categoria: 'Familiares' }, title: 'Juegos familiares' },
  { path: 'cartas', component: CategoriaComponent, data: { categoria: 'Cartas' }, title: 'Juegos de cartas' },
  { path: 'fiesta', component: CategoriaComponent, data: { categoria: 'Fiesta' }, title: 'Juegos de fiesta' },
  { path: 'login', component: LoginComponent, title: 'Ludoteca Central - Login' },
  { path: 'registro', component: RegistroComponent, title: 'Ludoteca Central - Registro' },
  { path: 'recuperar', component: RecuperarComponent, title: 'Ludoteca Central - Recuperar contraseña' },
  { path: 'perfil', component: PerfilComponent, canActivate: [authGuard], data: { rol: 'auth' }, title: 'Ludoteca Central - Perfil' },
  { path: 'carrito', component: CarritoComponent, canActivate: [authGuard], data: { rol: 'cliente' }, title: 'Ludoteca Central - Carrito' },
  { path: 'compras', component: ComprasComponent, canActivate: [authGuard], data: { rol: 'cliente' }, title: 'Ludoteca Central - Mis compras' },
  { path: 'admin', component: AdminComponent, canActivate: [authGuard], data: { rol: 'admin' }, title: 'Ludoteca Central - Administración' },
  { path: 'admin/dashboard', component: AdminDashboardComponent, canActivate: [authGuard], data: { rol: 'admin' }, title: 'Ludoteca Central - Dashboard JSON' },
  { path: 'index.html', redirectTo: '' },
  { path: 'catalogo.html', redirectTo: 'catalogo' },
  { path: 'login.html', redirectTo: 'login' },
  { path: 'registro.html', redirectTo: 'registro' },
  { path: 'recuperar.html', redirectTo: 'recuperar' },
  { path: 'perfil.html', redirectTo: 'perfil' },
  { path: 'carrito.html', redirectTo: 'carrito' },
  { path: 'compras.html', redirectTo: 'compras' },
  { path: 'admin.html', redirectTo: 'admin' },
  { path: '**', redirectTo: '' }
];
