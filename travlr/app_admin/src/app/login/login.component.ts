// Stephen Lewis
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication.service';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './login.component.html'
})
export class LoginComponent {
    credentials = { email: '', password: '' };
    formError = '';
    submitting = false;

    constructor(private auth: AuthenticationService, private router: Router) {}

    onLoginSubmit(): void {
        this.formError = '';
        if (this.submitting) return;
        if (!this.credentials.email.trim() || !this.credentials.password) {
            this.formError = 'Enter your email and password.';
            return;
        }

        this.submitting = true;
        this.auth.login({ name: '', email: this.credentials.email }, this.credentials.password)
            .subscribe({
                next: () => {
                    this.credentials.password = '';
                    this.submitting = false;
                    this.router.navigate(['/']);
                },
                error: err => {
                    this.formError = err.error?.message || 'Unable to log in. Check that Express is running.';
                    this.credentials.password = '';
                    this.submitting = false;
                }
            });
    }
}
