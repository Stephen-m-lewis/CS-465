// Stephen Lewis
import { inject } from '@angular/core';
import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthenticationService } from '../services/authentication.service';
import { API_BASE_URL } from '../services/trip-data.service';

// Only attach the token to our own protected trip API, never to other sites.
export const jwtInterceptor: HttpInterceptorFn = (request, next) => {
    const isTripAPI = request.url === API_BASE_URL + '/trips' ||
        request.url.startsWith(API_BASE_URL + '/trips/');
    const isWrite = ['POST', 'PUT', 'DELETE'].includes(request.method);
    if (!isTripAPI || !isWrite) return next(request);

    const auth = inject(AuthenticationService);
    const router = inject(Router);
    const authenticatedRequest = auth.isLoggedIn() ? request.clone({
        setHeaders: { Authorization: 'Bearer ' + auth.getToken() }
    }) : request;

    return next(authenticatedRequest).pipe(
        catchError((error: HttpErrorResponse) => {
            if (error.status === 401) {
                auth.logout();
                router.navigate(['/login']);
            }
            return throwError(() => error);
        })
    );
};
