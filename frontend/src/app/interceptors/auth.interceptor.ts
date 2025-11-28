import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectToken } from '../state/auth.selectors';
import { firstValueFrom } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = async (req, next) => {
  const store = inject(Store);
  const token = await firstValueFrom(store.select(selectToken));
  if (token) {
    req = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
  }
  return next(req);
};
