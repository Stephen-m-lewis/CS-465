// Stephen Lewis
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TripCardComponent } from '../trip-card/trip-card.component';
import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../models/trip';
import { AuthenticationService } from '../services/authentication.service';

@Component({
    selector: 'app-trip-listing',
    standalone: true,
    imports: [CommonModule, RouterLink, TripCardComponent],
    templateUrl: './trip-listing.component.html'
})
export class TripListingComponent implements OnInit {
    trips: Trip[] = [];
    message = '';
    loading = true;

    constructor(private tripData: TripDataService, private auth: AuthenticationService) {}

    isLoggedIn(): boolean {
        return this.auth.isLoggedIn();
    }

    ngOnInit(): void {
        this.getTrips();
    }

    // Refresh the cards using the current database records.
    getTrips(): void {
        this.loading = true;
        this.message = '';
        this.tripData.getTrips().subscribe({
            next: trips => {
                this.trips = trips;
                this.loading = false;
            },
            error: () => {
                this.message = 'Unable to retrieve trips. Check that the API is running.';
                this.loading = false;
            }
        });
    }

    deleteTrip(code: string): void {
        if (!this.isLoggedIn()) return;
        if (!window.confirm('Delete trip ' + code + '?')) {
            return;
        }
        this.tripData.deleteTrip(code).subscribe({
            next: () => this.getTrips(),
            error: err => this.message = err.error?.message || 'Unable to delete trip.'
        });
    }
}
