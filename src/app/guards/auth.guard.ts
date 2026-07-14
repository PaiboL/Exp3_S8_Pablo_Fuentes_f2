import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const rolNecesario = route.data['rol'];

  if (rolNecesario === 'auth' && auth.logueado) return true;
  if (rolNecesario === 'cliente' && auth.esCliente) return true;
  if (rolNecesario === 'admin' && auth.esAdmin) return true;

  return router.createUrlTree(['/login']);
};
