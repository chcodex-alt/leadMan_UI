import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const router = inject(Router);
  const token = localStorage.getItem('token');

  let authReq = req;

  if (token) {
    authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(authReq).pipe(
    catchError((error) => {

      if (error.status === 401) {
        Swal.fire({
          text: error.error?.error || 'Session expired. Please login again.',
          icon: 'error',
          confirmButtonText: 'OK'
        }).then(() => {
          localStorage.clear();
          router.navigate(['/login']);
        });
      }

      return throwError(() => error);
    })
  );
};
