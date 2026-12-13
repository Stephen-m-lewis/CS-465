// Stephen Lewis
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TripFormComponent } from '../trip-form/trip-form.component';
import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../models/trip';
import { AuthenticationService } from '../services/authentication.service';

@Component({
    selector: 'app-add-trip',
    standalone: true,
    imports: [CommonModule, TripFormComponent],
    templateUrl: './add-trip.component.html'
})
export class AddTripComponent {
    message = '';
    saving = false;

    constructor(private tripData: TripDataService, private router: Router, private auth: AuthenticationService) {}

    isLoggedIn(): boolean {
        return this.auth.isLoggedIn();
    }

    addTrip(trip: Trip): void {
        if (!this.isLoggedIn()) {
            this.router.navigate(['/login']);
            return;
        }
        this.saving = true;
        this.message = '';
        this.tripData.addTrip(trip).subscribe({
            next: () => this.router.navigate(['/']),
            error: err => {
                this.message = err.error?.message || 'Unable to add trip.';
                this.saving = false;
            }
        });
    }
}
