// Stephen Lewis
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication.service';

// Hide the forms even if someone types an admin route into the address bar.
export const authGuard: CanActivateFn = () => {
    const auth = inject(AuthenticationService);
    return auth.isLoggedIn() || inject(Router).createUrlTree(['/login']);
};
