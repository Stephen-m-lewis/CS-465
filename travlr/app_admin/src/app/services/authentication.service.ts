// Stephen Lewis
import { Inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { BROWSER_STORAGE } from '../storage';
import { AuthResponse } from '../models/auth-response';
import { User } from '../models/user';
import { TripDataService } from './trip-data.service';

@Injectable({ providedIn: 'root' })
export class AuthenticationService {
    private readonly tokenKey = 'travlr-token';

    constructor(@Inject(BROWSER_STORAGE) private storage: Storage,
        private tripData: TripDataService) {}

    getToken(): string {
        return this.storage.getItem(this.tokenKey) || '';
    }

    saveToken(token: string): void {
        this.storage.setItem(this.tokenKey, token);
    }

    logout(): void {
        this.storage.removeItem(this.tokenKey);
    }

    // Decode the payload for display and expiration checks only.
    // The API verifies the actual signature before allowing any changes.
    private getPayload(): (User & { exp: number }) | null {
        try {
            const parts = this.getToken().split('.');
            if (parts.length !== 3 || parts.some(part => !part)) return null;
            const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
            const bytes = Uint8Array.from(atob(base64), char => char.charCodeAt(0));
            const payload = JSON.parse(new TextDecoder().decode(bytes));
            if (typeof payload.exp !== 'number' || typeof payload.email !== 'string' ||
                typeof payload.name !== 'string') return null;
            return payload;
        } catch {
            return null;
        }
    }

    isLoggedIn(): boolean {
        const payload = this.getPayload();
        return !!payload && payload.exp > Date.now() / 1000;
    }

    getCurrentUser(): User | null {
        const payload = this.getPayload();
        if (!payload || payload.exp <= Date.now() / 1000) return null;
        return { email: payload.email, name: payload.name };
    }

    // The component waits for the response instead of using a timer.
    login(user: User, password: string): Observable<AuthResponse> {
        return this.tripData.login(user, password).pipe(
            tap(response => this.saveToken(response.token))
        );
    }

    register(user: User, password: string): Observable<AuthResponse> {
        return this.tripData.register(user, password).pipe(
            tap(response => this.saveToken(response.token))
        );
    }
}
