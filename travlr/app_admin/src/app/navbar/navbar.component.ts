// Stephen Lewis
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthenticationService } from '../services/authentication.service';

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './navbar.component.html'
})
export class NavbarComponent {
    constructor(private auth: AuthenticationService, private router: Router) {}

    isLoggedIn(): boolean {
        return this.auth.isLoggedIn();
    }

    onLogout(): void {
        this.auth.logout();
        this.router.navigate(['/']);
    }
}
