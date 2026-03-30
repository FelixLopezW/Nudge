import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { from, switchMap } from 'rxjs';
import { AuthService } from './auth.service';

// Why an interceptor? Every API call to our backend needs an Authorization header
// with the Firebase JWT. Instead of adding it manually in every service/component,
// this interceptor automatically attaches it to every outgoing HTTP request.
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);

  // Only attach token to our own backend — not external APIs
  if (!req.url.startsWith('/api') && !req.url.startsWith('http://localhost:3000')) {
    return next(req);
  }

  return from(auth.getIdToken()).pipe(
    switchMap(token => {
      if (!token) return next(req);

      const authReq = req.clone({
        setHeaders: { Authorization: `Bearer ${token}` },
      });
      return next(authReq);
    })
  );
};
