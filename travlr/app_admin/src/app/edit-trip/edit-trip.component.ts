// Stephen Lewis
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TripFormComponent } from '../trip-form/trip-form.component';
import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../models/trip';

@Component({
    selector: 'app-edit-trip',
    standalone: true,
    imports: [CommonModule, RouterLink, TripFormComponent],
    templateUrl: './edit-trip.component.html'
})
export class EditTripComponent implements OnInit {
    trip?: Trip;
    message = '';
    saving = false;
    loading = true;
    private tripCode = '';

    constructor(private tripData: TripDataService, private route: ActivatedRoute,
        private router: Router) {}

    ngOnInit(): void {
        // Load the existing record before filling the form.
        this.tripCode = this.route.snapshot.paramMap.get('code') || '';
        this.tripData.getTrip(this.tripCode).subscribe({
            next: trip => {
                this.trip = trip;
                this.loading = false;
            },
            error: err => {
                this.message = err.error?.message || 'Unable to retrieve trip.';
                this.loading = false;
            }
        });
    }

    updateTrip(trip: Trip): void {
        this.saving = true;
        this.message = '';
        this.tripData.updateTrip(this.tripCode, trip).subscribe({
            next: () => this.router.navigate(['/']),
            error: err => {
                this.message = err.error?.message || 'Unable to update trip.';
                this.saving = false;
            }
        });
    }
}
