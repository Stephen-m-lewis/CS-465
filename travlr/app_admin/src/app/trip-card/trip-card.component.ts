// Stephen Lewis
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Trip } from '../models/trip';

@Component({
    selector: 'app-trip-card',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './trip-card.component.html',
    styleUrl: './trip-card.component.css'
})
export class TripCardComponent {
    @Input({ required: true }) trip!: Trip;
    @Output() removeTrip = new EventEmitter<string>();

    // Let the listing handle the actual delete request.
    deleteTrip(): void {
        this.removeTrip.emit(this.trip.code);
    }
}
